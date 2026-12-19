import { createStore, Reducer } from 'redux';

export interface ProjectState {
  photosTaken: number;
  lastNotification: string;
}

export type ProjectAction =
  | { type: 'photo/captured' }
  | { type: 'notification/received'; payload: string };

export const initialProjectState: ProjectState = {
  photosTaken: 0,
  lastNotification: '',
};

export const projectReducer: Reducer<ProjectState, ProjectAction> = (
  state = initialProjectState,
  action
) => {
  switch (action.type) {
    case 'photo/captured':
      return { ...state, photosTaken: state.photosTaken + 1 };
    case 'notification/received':
      return { ...state, lastNotification: action.payload };
    default:
      return state;
  }
};

export const projectStore = createStore(projectReducer);
