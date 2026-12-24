export default function Logout(navigate) {
    localStorage.removeItem("doc_uid");
    localStorage.removeItem("doc_registerId");
    navigate("/");
}
