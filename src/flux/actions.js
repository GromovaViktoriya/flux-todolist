export const createTaskAC = (task) => ({ type: 'CREATE_TASK', payload: task });
export const deleteTaskAC = (id) => ({ type: 'DELETE_TASK' , payload: id });
export const updateTaskAC = ({id, title}) => ({ type: 'UPDATE_TASK_TITLE', payload: {id, title} });
export const toggleTaskStatusAC = (id) => ({ type: 'TOGGLE_TASK_STATUS', payload: id });
export const setTasksAC = (tasks) => ({ type: 'SET_TASKS', payload: tasks });
export const deleteFinishedTasksAC = (deletedIds) => ({ type: 'DELETE_FINISHED_TASKS', payload: deletedIds });
export const setErrorAC = (error) => ({ type: 'SET_ERROR', payload: error });
export const setIsLoadingAC = (isLoading) => ({ type: 'SET_IS_LOADING', payload: isLoading });