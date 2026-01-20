const Child=({data})=>{
    return(
        <>
        <ul>
            {data && data.map(name=><li key={name.id}>{name.title}</li>)}
            <p>Children</p>
        </ul>
        </>

    )
}

export default Child