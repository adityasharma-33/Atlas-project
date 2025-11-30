function Card({Data}){
    return(
        <>
        <div className="bg-gray-500/5 text-white mt-10 w-[400px] px-10 py-10 rounded-2xl border-2 border-transparent  ">
            <h3 className="text-xl font-semibold">{Data?.countryName}</h3>
            <p className="text-base font-normal text-white mt-2"><span className="text-base font-medium text-gray-500">capital: </span>{Data?.capital}</p>
            <p className="text-base font-normal text-white mt-2"><span className="text-base font-medium text-gray-500">Population: </span>{Data?.population}</p>
            <p className="text-base font-normal text-white mt-2"><span className="text-base font-medium text-gray-500">InterestingFacts: </span>{Data?.interestingFact}</p>
        </div>
        </>
    )
}
export default Card;