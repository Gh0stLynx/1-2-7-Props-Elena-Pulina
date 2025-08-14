interface Props {
  interests?: string[];
}

export default function Interests({ interests }: Props) {
  return (
    <div className='card'>
      <div className='card-header'>Интересы</div>
      <div className='card-content'>
        {interests && interests.length > 0 ? (
          <ul>
            {interests.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>не указано</p>
        )}
      </div>
    </div>
  );
}
