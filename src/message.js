








const initialState={
  message:"hello world",
}
export default function messageReducer(state=initialState,action){
  switch(action.type){
    case 'CHANGE_MESSAGE':
      return {message:action.payload}
      default:
        return state
  }
}