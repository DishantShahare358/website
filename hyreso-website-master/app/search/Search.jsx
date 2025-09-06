"use client";
import { Button } from "@/components/ui/button";
import Footbar from "../_components/footer";
import Navbar from "../_components/navbar";
import { Search } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import { use, useEffect, useState } from "react";
import { supabase } from "@/utils/supabase/client";
import Link from "next/link";

const SearchPage = () => {
    const searchParams = useSearchParams();
    const job = searchParams.get('job');
    const [search, setSearch] = useState('');
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        console.log(job);
        setSearch(job);
    }, [job]);

    useEffect(() => {
        const handleSearch = async () => {

            const currentDate = new Date().toISOString().split("T")[0];

            const { data, error } = await supabase
                .from('jobs')
                .select('*')
                .ilike('job_role', `%${search}%`)
                .lte("start_date", currentDate)
                .gte("end_date", currentDate);

            if (error) {
                console.log(error);
            }
            console.log(data);
            setJobs(data);
        }

        if (search) {
            handleSearch();
        }
    }, [search]);



    return (
        <div className="">
            <div className="px-20 py-10 bg-[#F4F5F9]">
                <div className="flex gap-6">
                    <div className="w-2/3">
                        <div className="flex items-center gap-4 mt-4 w-full bg-white p-2 rounded-md">
                            <Search className="text-muted-foreground" />
                            <input type="text" placeholder="Search Job Role " className="outline-none flex-1"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button className="px-8">Search Now</Button>
                        </div>

                        {jobs.map((job) => (
                            <div key={job.job_id} className="p-4 bg-white rounded-lg my-6  flex gap-4 items-center">
                                <div className="px-10 border-r">
                                    <div className="size-20 rounded-full border"
                                        style={{
                                            backgroundImage: `url(${job.company_logo})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    ></div>
                                </div>
                                <div className="flex justify-between items-center w-full">
                                    <div>
                                        <div className="flex">
                                            <h2 className="text-xl font-semibold text-[#2a3c94] pr-4  mr-4">{job.job_role || "Not Defined"}</h2>
                                            {/* <p className="text-muted-foreground">{job.location || "Not Defined"}</p> */}
                                        </div>
                                        <p className="mt-1 font-semibold text-muted-foreground">
                                            {job.company_name || "Not Defined"}
                                        </p>
                                        <div className="flex gap-6 items-center mt-4">
                                            <div className="flex flex-col items-center">
                                                <p className="text-muted-foreground mb-2">Total Exp.</p>
                                                <p className="bg-[#F5F7FF] py-1 rounded-full px-6">{job.experience || 0} Yrs</p>
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <p className="text-muted-foreground mb-2">Current CTC</p>
                                                <p className="bg-[#F5F7FF] py-1 rounded-full px-6">{job.salary || 0} LPA</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <Button className="bg-[#263E9F] hover:bg-[#263E9F]">
                                            Apply Now
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )
                        )}
                    </div>
                    <div className="w-1/3">
                        <Link href={'https://hyresoo.app.link/'} target="_blank">
                            <img src="/promo.png" alt="" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchPage;