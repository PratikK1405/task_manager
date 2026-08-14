from fastapi import APIRouter, HTTPException, Header, Depends
from app.database import supabase
from app.schemas import TaskCreate, TaskUpdate, TaskResponse
from typing import List, Optional
import jwt
from app.config import SUPABASE_JWT_SECRET

router = APIRouter(prefix="/api/tasks", tags=["tasks"])


def get_current_user(authorization: str = Header(...)):
    """Extract user ID from Supabase JWT token"""
    try:
        token = authorization.replace("Bearer ", "")
        payload = jwt.decode(
            token,
            SUPABASE_JWT_SECRET,
            algorithms=["HS256"],
            audience="authenticated"
        )
        return payload.get("sub")
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid or expired token")


# GET all tasks for logged-in user
@router.get("/", response_model=List[TaskResponse])
def get_tasks(user_id: str = Depends(get_current_user)):
    response = supabase.table("tasks").select("*").eq("user_id", user_id).order("created_at", desc=True).execute()
    return response.data


# POST create a new task
@router.post("/", response_model=TaskResponse)
def create_task(task: TaskCreate, user_id: str = Depends(get_current_user)):
    data = task.model_dump()
    data["user_id"] = user_id
    response = supabase.table("tasks").insert(data).execute()
    if not response.data:
        raise HTTPException(status_code=400, detail="Failed to create task")
    return response.data[0]


# PUT update an existing task
@router.put("/{task_id}", response_model=TaskResponse)
def update_task(task_id: str, task: TaskUpdate, user_id: str = Depends(get_current_user)):
    data = {k: v for k, v in task.model_dump().items() if v is not None}
    response = supabase.table("tasks").update(data).eq("id", task_id).eq("user_id", user_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
    return response.data[0]


# DELETE a task
@router.delete("/{task_id}")
def delete_task(task_id: str, user_id: str = Depends(get_current_user)):
    response = supabase.table("tasks").delete().eq("id", task_id).eq("user_id", user_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted successfully"}