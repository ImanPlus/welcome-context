export const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "SET_LANGUAGE":
      return {
        ...state, lan: action.payload
      }

    default:
      return state
  }
}