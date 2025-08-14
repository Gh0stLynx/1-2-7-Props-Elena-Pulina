interface Props {
  location?: {
    city: string;
    country: string;
    address?: string;
  };
}

export default function Location({ location }: Props) {
  return (
    <div className='card'>
      <div className='card-header'>Местоположение</div>
      <div className='card-content'>
        {location ? (
          <>
            <p>Город: {location.city}</p>
            <p>Страна: {location.country}</p>
            <p>Адрес: {location.address || 'не указано'}</p>
          </>
        ) : (
          <p>не указано</p>
        )}
      </div>
    </div>
  );
}
