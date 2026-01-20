// import axios from "axios";
import { useQuery } from 'react-query';


const FetchAxiosReactQuery= () => {
    
     // Using Fetch API
        // fetch('https://api.github.com/users/iliakan')
        // .then(response => response.json())
        // .then(data => console.log(data))
        // .catch(error => console.error('Error:', error))

    // Using Axios API
        // axios.get('https://api.github.com/users/iliakan')
        // .then(res => console.log(res))
        // .catch(error => console.error('Error:', error))

    
    //     axios.all([
    //         axios.get('https://api.github.com/users/iliakan'), 
    //         axios.get('https://api.github.com/users/taylorotwell')
    //       ])
    //       .then(axios.spread((obj1, obj2) => {
    //         // Both requests are now complete
    //         console.log(obj1.data.login + ' has ' + obj1.data.public_repos + ' public repos on GitHub');
    //         console.log(obj2.data.login + ' has ' + obj2.data.public_repos + ' public repos on GitHub');
    //       }));

    // Promise.all([
    //     fetch('https://api.github.com/users/iliakan'),
    //     fetch('https://api.github.com/users/taylorotwell')
    //   ])
    //   .then(async([res1, res2]) => {
    //     const a = await res1.json();
    //     const b = await res2.json();
    //     console.log(a.login + ' has ' + a.public_repos + ' public repos on GitHub');
    //     console.log(b.login + ' has ' + b.public_repos + ' public repos on GitHub');
    //   })
    //   .catch(error => {
    //     console.log(error);
    //   });

    async function fetchData() {
        // const response = await fetch('https://api.example.com/data');
        const response = await fetch('https://api.github.com/users/iliakan');
        const data = await response.json();
        return data;
      }
      
    //useQuery is a custom hook within React Query used to fetch data
    const { isLoading, isError, data, error } = useQuery('myData', fetchData);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }

    return <div>Data: {data && console.log(data)}</div>;
}

export default FetchAxiosReactQuery