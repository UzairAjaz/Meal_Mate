export default function CardDetailSkeleton() {
    function CardSkeleton() {
        return <>
            <div className="flex flex-col gap-6 justify-between mt-8 w-96 h-[30rem] rounded-2xl shadow-2xl animate-pulse">
                <div className="w-full h-60 bg-gray-200 overflow-hidden rounded-t-2xl">
                    <img src="/"
                        className="w-full h-full rounded-t-2xl object-cover" />
                </div>
                <h2 className="font-bold text-lg ml-5 capitalize"></h2>
                <button className="w-[90%] bg-gray-200 text-gray-200 rounded m-5 self-center font-bold tracking-widest p-3">View Details</button>
            </div>
        </>
    }
    return (<>
        <div className="flex flex-wrap gap-6 justify-center mt-8">
            {Array.from({ length: 9  }).map((_, index) => (
                <CardSkeleton key={index} />
            ))}
        </div>
    </>
    );
}
