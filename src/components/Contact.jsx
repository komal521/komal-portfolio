import React,{useState} from "react";
import {motion} from "framer-motion";

const Contact =() =>{
   
        const [formData,setFormData]=useState({
            name:"",
            email:"",
            message:""
        });
        const handleChange = (e)=>{
            setFormData({
                ...formData,
                [e.target.name]:e.target.value
            });
        };
        const handleSubmit =(e)=>{
            e.preventDefault();
            console.log("submitted Data",formData);
            setFormData({
                name:"",
                email:"",
                message:""
            });
        };
    
    return (
        <section
        id="Contact"
        className="relative pt-8 pb-10 bg-dark-100 overflow-hidden">
            {/*animated background glow */}
            <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500 to-pink-500
            opacity-20 blur-3xl rounded-full-translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
           <div className="relative container mx-auto px-6 max-w-5xl ">
            <motion.div 
             initial={{opacity:0, y:40}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.8}}
            viewport={{once:true}}
            className="text-center mb-10"
            >
                <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                    Contact<span className="text-purple-900"> Me</span>
                </h2>
                <p className="text-gray-400 mt-4 text-lg">let's build something amazing together</p>

            </motion.div>
                                {/*animated card */}

        <motion.div 
        initial={{opacity:0, scale:0.9}}
            whileInView={{opacity:1, scale:1}}
            transition={{ duration:0.8}}
            viewport={{once:true}}
            className="p-[3px] rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500
            to-orange-500 animate-gradient">
                <div className="bg-dark-200 rounded-3xl p-10 md:p-14">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* name */}
                        <motion.div
                        whileHover={{scale:1.03}}>
                            <label className="text-white-600 text-lg"
                            >Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange}
                             placeholder="Enter your Name"
                            className="w-full mt-2 px-6 py-4 rounded-xl bg-dark-300 
                            text-white outline-none border border-transparent focus:border-purple-500 transition-all"/>
   
                        </motion.div>
                        {/*Email */}
                        <motion.div
                        whileHover={{scale:1.03}}>
                            <label className="text-gray-300 text-lg mb-2">Email</label>
                            <input type="Email" name="email" value = {formData.email} onChange={handleChange} placeholder="Enter your Email"
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-dark-300 text-white
                            outline-none border border-transparent focus:border-pink-500 transition-all"
                            />
                        </motion.div>
                        {/*Message */}
                        <motion.div
                        whileHover={{scale:1.02}}
                        className="md:col-span-2">
                            <label
                            className="text-gray-300 text-lg">Message </label>
                            <textarea name="message" value={formData.message} onChange={handleChange}
                             rows="5" placeholder="Write your Message"
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-dark-300 text-white
                            outline-none border border-transparent focus:border-orange-500 transition-all"></textarea>
                            
                        </motion.div>
                               {/*button */}
                               <div
                               className="md:col-span-2 text-center mt-4">
                                <motion.button type="submit"
                                whileHover={{
                                    scale:1.1,
                                    boxShadow:"0px 0px 30px rgba(236,72,153,0.8)",
                                }}
                                whileTap={{scale:0.95}}
                                className="px-16 py-5 text-lg font-semibold rounded-full
                                text-white bg-gradient-to-r from-purple-500 via-pink-500
                                to-orange-500"
                                >Send Message
                             </motion.button> </div>
                               </form>
                                </div>
                                </motion.div>
                                    </div>
                                     </section>
                                        );

                                      };
                             export default Contact;