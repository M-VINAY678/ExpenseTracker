import { useContext, useState } from "react";
import { userContext } from "../Providers";
import { useQuery } from "@tanstack/react-query";
import { PieChart, BarChart } from '@mui/x-charts';
import axios from "axios";
import Loading from "./Loading";
import './dashBoradSytling.css';
export default function Dashboard() {
    console.log('rerendered');
    const { uid, savings,investments,current } = useContext(userContext);
    const [count,setCount] = useState(1);
    const fetchExpenseDataInCategoryWise = async () => {
        //Why expenses of every user?
        //get data of the required user
        const response = await axios.get("http://localhost:5000/expenses/")
        const ResponseData = response.data;
        const sums = { investment: 0, travelling: 0, food: 0, grocery: 0, shopping: 0, emi: 0, entertainment: 0, vacation: 0, other: 0 };
        const filteredData = (ResponseData).filter((data) => data.uid === uid);
        filteredData.forEach(item => {
            const category = item.category;
            const amount = Number(item.amount);
            if (sums.hasOwnProperty(category)) {
                sums[category] += amount;
            }
            else {
                sums.other += amount;
            }
        });
        return sums

    };

    // 2 things
    // - What happens if the component rerenders for some reason? the api call should not happens
    // - How do you store the data across renders?
    const { data, isLoading, error } = useQuery({
        queryKey: ["category", uid],
        queryFn: fetchExpenseDataInCategoryWise
    })

    console.log(data)
    if (isLoading) {
        return (
            <>
               return <Loading/>
            </>
        );
    }
    if (error) {
        return (<>
            <h2>Error....</h2>
        </>);
    }
    return (
        <>
            {/*<div>
                {
                    data && Object.entries(data).map(([key, value]) => (
                        <div key={key}> {key}:{value}</div>
                    ))
                }
            </div>*/}
            <div className="chart-container">
                <div>
                    <BarChart
                        series={[
                            {
                                data: Object.values(data)
                            },
                        ]}
                        xAxis={[{ data: Object.keys(data) }]}
                        yAxis={[{ width: 50 }]}
                        width={700}
                        height={500}
                    />
                </div>
                <div>
                    <BarChart
                        series={[
                            {
                                data: [data.investment,current]
                            },
                            {
                                data:[investments,savings]
                            }
                        ]}
                        xAxis={[{ data: ["investments","savings"]}]}
                        yAxis={[{ width: 50 }]}
                        width={300}
                        height={500}
                    />
                </div>
                <div>
                    <PieChart
                        series={[
                            {
                                data: Object.entries(data).map(([key, value], idx) => (
                                    {
                                        id: idx,
                                        value: value,
                                        label: key
                                    }
                                ))

                            },
                        ]}
                        width={400}
                        height={400}
                    />
                </div>
            </div>
            <button onClick={()=>{setCount(count+1)}}>hello</button>
        </>
    );
}