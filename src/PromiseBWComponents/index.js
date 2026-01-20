import Child from "./Child1";

const PromiseBWComponents=()=>{
   

    const async2 = new Promise((res, rej)=>{
        return setTimeout(()=>{
            rej('Error Occured')
        },0)
    })

    return(
        <>
        <Child promiseFunction = {async1} />
        <Child promiseFunction = {async2} />
        </>
    )
}

export default PromiseBWComponents;