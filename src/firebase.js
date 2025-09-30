import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth";
import {addDoc, collection, getFirestore} from "firebase/firestore";
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyBrUloUH7k-RSxKmA9GcUhYODByQvszd8k",
  authDomain: "netflix-clone-6e5b3.firebaseapp.com",
  projectId: "netflix-clone-6e5b3",
  storageBucket: "netflix-clone-6e5b3.firebasestorage.app",
  messagingSenderId: "820649055233",
  appId: "1:820649055233:web:c7b4af2b65bf5657ac5c00"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name ,email, password)=>{
  //console.log("in signup")
    try{

        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
        uid: user.uid,
        name,
        authProvider: "local",
        email,
    });
}catch (error){
    console.log(error);
  
    toast.error(error.code.split('/')[1].split('-').join(" "));
}
}

const login =   async(email, password)=>{
  try{
    console.log("in login")
   await signInWithEmailAndPassword(auth, email, password);
   console.log("out login")

  }catch(error){
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const logout = ()=>{
    signOut(auth);
}

export {auth , db, login, signup, logout};