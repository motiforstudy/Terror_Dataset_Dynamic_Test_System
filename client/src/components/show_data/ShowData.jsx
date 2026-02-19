import { useState, useEffect } from "react";

function ShowData() {

    const [data, setData] = useState()

    async function getAllData() {
        try {
            const res = await fetch("http://localhost:3000/get_data")
            const allData = await res.json();
            console.log(allData.data);
            setData(allData.data)
        } catch (error) {
            console.log("the problem is in get all data in the client: ", error);
        }
    }

    useEffect(() => {
        getAllData()
        console.log(data);
    }, [])

    return (
        <div>
            <table>
                <tr>
                    <th>eventid</th>
                    <th>year</th>
                    <th>country</th>
                    <th>city</th>
                    <th>attack type</th>
                    <th>motive</th>
                </tr>
                {data?.map((item, index) =>{
                    return(
                        <tr key={index}>
                        <td>{item.eventid}</td>
                        <td>{item.iyear}</td>
                        <td>{item.country_txt}</td>
                        <td>{item.city}</td>
                        <td>{item.attacktype1_txt}</td>
                        <td>{item.motive}</td>
                        </tr>
                    )
                })}
            </table>
        </div>
    )
}

export default ShowData
