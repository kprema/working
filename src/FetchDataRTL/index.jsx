import {useDispatch, useSelector} from 'react-redux'
import datafetchSlice from './datafetchSlice'
import { useEffect } from 'react';

const FetchDataRTL = () =>{
    const dispatch = useDispatch();
    const data= useSelector(state=>state.data)

    useEffect(()=>{
        dispatch(datafetchSlice)
    })
    return(
        <>
            <p>Fetch data using Redux toolkit</p>
            {data && data.map((i)=><p>showing data</p>)}
        </>
    )
}

export default FetchDataRTL