import Image from 'next/image'

const Cards = ({data}:any) => {
  return (
    <div className="card-item-row">
        {data && data.map((items:any)=>(
            <div key={items.id} className="card-item">
            <Image src={items.image} alt={items.image} width={100} height={100}/>
        </div>
        ))}
    </div>
  );
};

export default Cards;
