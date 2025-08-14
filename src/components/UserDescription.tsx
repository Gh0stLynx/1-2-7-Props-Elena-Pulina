import { UserProfile } from '../App';

interface Props {
  user: UserProfile;
  defaultPhoto: string;
}

export default function UserDescription({ user, defaultPhoto }: Props) {
  const isDefaultPhoto = !user.photoUrl;
  const photo = user.photoUrl || defaultPhoto;

  return (
    <div className='description'>
      <img
        src={photo}
        alt='Фото пользователя'
        style={{
          width: '100px',
          height: '100px',
          borderRadius: isDefaultPhoto ? '' : '50%',
          objectFit: 'cover'
        }}
      />
      <h4>{user.userName}</h4>
      <p>{user.userDescription}</p>
      <p>{user.openForWork ? 'В поиске работы' : 'Не ищу работу'}</p>
    </div>
  );
}
