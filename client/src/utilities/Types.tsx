 export interface Todo {
  _id: string | number;
  title: string;
  isCompleted: boolean;
  createdAt: string, 
}

export interface TodoDetailsProps {
   todo: Todo
}
 
export interface userInfo {
   name: string, 
   profileImg: File | null, 
   email: string,
   password: string
}
 
 
interface UserData {
  email: string | null;
  profileImg: string | null;
}

export interface UserInfo {
  token: string | null;
  userData: UserData | null;
}

export const initialUserInfo = {
  token: null,
  userData: {
    email: null,
    profileImage: null
  }
};

// export interface userData{
//    message: string,
//    email: string,
//    profileImg: string
// }

// export interface UserSignInfo{
//    user:userInfo, 
//    userImg: unknown
// }


// export interface todoReducerState {
//       todos: Todo[] | null;
//       completedTodo: Todo[];
//       activeTodos: Todo[];
//       isLoading: boolean;
// }