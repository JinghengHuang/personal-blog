import Link from "next/link";
import User from "./user";
export default function Header(){

    return (<div className="min-h-[5vh] border-b-2 border-b-solid border-red-600 pt-2 pl-2 bg-background min-w-[100vw]">
        <Link className="mx-5" href="/">Main</Link>
        <Link className="mx-5" href="/manage">Manage</Link>
        <User username="Guest"></User>
    </div>)
}