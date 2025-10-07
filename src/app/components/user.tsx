export default function User({username}: {username:string}){
    return (<div className="inline float-right mr-20">
        {username}
    </div>)
}