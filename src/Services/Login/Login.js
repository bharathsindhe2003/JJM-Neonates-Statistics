import { database } from "../Firebase/config.js";
import { ref, query, get } from "firebase/database";
import { toast } from "react-toastify";
import { auth } from "../Firebase/config.js";
import { signInWithEmailAndPassword } from "firebase/auth";

export default async function handleLogin(username, password, rememberMe, navigate) {
    try {
        if (!username || !password) {
            toast.error("Username and Password are required");
            return;
        }
        if (rememberMe) {
            localStorage.setItem("username", username);
            localStorage.setItem("password", password);
            localStorage.setItem("rememberMe", "true");
        } else {
            localStorage.removeItem("username");
            localStorage.removeItem("password");
            localStorage.setItem("rememberMe", "false");
        }
        // For demo purposes, accept any username/password
        const response = await signInWithEmailAndPassword(auth, username, password);

        if (response.user) {
            toast.success("Login successful");
            // console.log("User", response.user);
            const uid = response.user.uid;
            const path = `/doctors/${uid}/registerId`;
            const dashStatsQuery = query(ref(database, path));
            const snapshot = await get(dashStatsQuery);
            const registerId = snapshot.val();

            if (uid && registerId) {
                localStorage.setItem("doc_uid", uid);
                localStorage.setItem("doc_registerId", registerId);
                navigate("/dashboard");
            }
        }
    } catch (error) {
        console.error("Error during login:", error);
        if (error.code === "auth/invalid-credential") toast.error("Invalid Credentials");
        else toast.error(error.code);
    }
}
