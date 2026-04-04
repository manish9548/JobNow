import { Avatar, AvatarGroup, TextInput } from '@mantine/core';
import boyImg from '../assets/boy1.png';
import { IconSearch } from '@tabler/icons-react';

const DreamJob = () => {
    return (
        <div className="flex items-center px-20 py-10 min-h-[80vh] bg-mineshaft-950 font-sans">
            {/* LEFT CONTENT */}
            <div className="flex flex-col w-1/2 gap-6 z-10">
                <div className="text-6xl font-bold text-mineshaft-100 [&>span]:text-bright-sun-400 leading-tight">
                    Find Your <span>Dream</span> <span>Job</span> With Us
                </div>

                <div className="text-lg text-mineshaft-300 w-[90%]">
                    Good life begins with a good company. Start your career journey with us and explore thousands of opportunities.
                </div>

                {/* SEARCH BAR SECTION */}
                <div className='flex gap-3 mt-5 bg-mineshaft-900 p-4 rounded-xl w-fit shadow-2xl'>
                    <TextInput 
                        className='text-mineshaft-100' 
                        variant='unstyled' 
                        label="Job Title" 
                        placeholder='Software Engineer' 
                        styles={{ label: { color: 'var(--mantine-color-gray-5)' } }}
                    />
                    <div className="border-l border-mineshaft-700 h-12 self-center"></div>
                    <TextInput 
                        className='text-mineshaft-100' 
                        variant='unstyled' 
                        label="Job Type" 
                        placeholder='Fulltime' 
                        styles={{ label: { color: 'var(--mantine-color-gray-5)' } }}
                    />
                    <div className='flex items-center justify-center h-12 w-12 bg-bright-sun-400 text-mineshaft-950 rounded-lg hover:bg-bright-sun-500 cursor-pointer transition-all self-end'>
                        <IconSearch size={24} stroke={2.5} />
                    </div>
                </div>
            </div>

            {/* RIGHT IMAGE SECTION */}
            <div className="w-1/2 flex items-center justify-center relative">
                {/* Background Glow */}
                <div className="absolute w-80 h-80 bg-bright-sun-400/20 blur-[120px] rounded-full"></div>

                <div className="w-[30rem] relative">
                    <img
                        src={boyImg}
                        alt="Job Seeker"
                        className="w-full h-auto drop-shadow-2xl"
                    />

                    {/* FLOATING CARD 1: 10k+ Jobs */}
                    <div className='absolute -right-10 top-[20%] w-fit border-bright-sun-400 border bg-mineshaft-950/60 backdrop-blur-md rounded-xl p-3 shadow-xl'>
                        <div className='text-center mb-2 text-xs font-semibold text-mineshaft-100'>10k+ got jobs</div>
                        <AvatarGroup>
                            <Avatar src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-1.png" />
                            <Avatar src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-2.png" />
                            <Avatar src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-3.png" />
                            <Avatar color="bright-sun.4">+5</Avatar>
                        </AvatarGroup>
                    </div>

                    {/* FLOATING CARD 2: Job Card */}
                    <div className='absolute -left-10 bottom-[15%] w-fit bg-mineshaft-950/60 border border-mineshaft-700 backdrop-blur-md rounded-xl p-4 shadow-xl'>
                        <div className='flex gap-3 items-center mb-3'>
                            <div className='w-10 h-10 p-1.5 bg-mineshaft-900 rounded-lg border border-mineshaft-700'>
                                <img src='/google.png' alt="Google" className='w-full h-full object-contain' />
                            </div>
                            <div className='text-sm text-mineshaft-100'>
                                <div className='font-bold'>Software Engineer</div>
                                <div className='text-mineshaft-400 text-xs'>New York, USA</div>
                            </div>
                        </div>
                        <div className='flex justify-between gap-5 text-mineshaft-300 text-[10px] font-medium'>
                            <span>1 day ago</span>
                            <span>120 Applicants</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DreamJob;