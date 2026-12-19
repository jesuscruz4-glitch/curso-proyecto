import { createStore } from 'redux';
import { initialProjectState, projectReducer } from '../app/core/project.reducer';

describe('projectReducer', () => {
  it('initializes the project counters and notification state', () => {
    expect(createStore(projectReducer).getState()).toEqual(initialProjectState);
  });

  it('updates photo count and latest notification through a Redux store', () => {
    const store = createStore(projectReducer);

    store.dispatch({ type: 'photo/captured' });
    store.dispatch({ type: 'notification/received', payload: 'Prueba FCM' });

    expect(store.getState()).toEqual({
      photosTaken: 1,
      lastNotification: 'Prueba FCM',
    });
  });

  it('preserves state for unknown actions', () => {
    const state = { photosTaken: 3, lastNotification: 'Anterior' };

    expect(projectReducer(state, { type: 'unknown' } as never)).toBe(state);
  });
});
