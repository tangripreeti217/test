interface User{
    id: number, user: string, isLoggedIn : boolean
}

function userData({id, user, isLoggedIn}: User){
    return(
        <>
        <h1>{id}</h1>
        <h2>{isLoggedIn ? "Done" : "Pending"}</h2>
        </>
    )
}

