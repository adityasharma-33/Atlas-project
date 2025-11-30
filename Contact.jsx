

function Contact(){
    const handleFormsubmit = (formData)=>{
console.log(formData.entries());
const formInputData = Object.fromEntries(formData.entries());
console.log(formInputData);
    }
    return(
             <>
             <div className="h-[80vh] container mx-auto mt-20 mb-20  flex flex-col justify-center">
                <h2 className="text-center text-2xl font-bold">Contact us </h2>
          
                <form action={handleFormsubmit}className="w-[50%] sm:w-[30%] flex flex-col container mx-auto gap-5 mt-10 ">
                    <input type="text" required autoComplete="false" placeholder="enter your name" name="username" className="border-1 border-white px-4 py-2 rounded-xl" />
                       <input className="border-1 border-white px-4 py-2 rounded-xl" type="email" required autoComplete="false" placeholder="enter your name" name="email"/>
                       <textarea className="border-1 border-white px-4 py-2 rounded-2xl"  rows="5" name="message" placeholder="enter your message" required autoComplete="false"></textarea>
                       <button className="px-4 py-2 w-full bg-gray-800/5 border-1" type="submit">Send</button>
                </form>
            
             </div>
        

        </>
      
       
    )
}
export default Contact;