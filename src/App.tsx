import defaultUserPhoto from './assets/photo-default.svg';
import DensPhoto from './assets/DensPhoto.png'
import './App.css';
import UserDescription from './components/UserDescription';
import ContactInfo from './components/ContactInfo';
import Location from './components/Location';
import Interests from './components/Interests';

export interface UserProfile {
  userName: string;
  photoUrl?: string;
  userDescription: string;
  openForWork?: boolean;
  contactInfo: {
    email: string;
    phone?: string;
  };
  location?: {
    city: string;
    country: string;
    address?: string;
  };
  interests?: string[];
}

function App() {
  const userProfile = {
    userName: 'Дэн', // обязательное свойство
    photoUrl: DensPhoto, // необязательное свойство
    userDescription: 'Любитель React и фронтенд разработки', // обязательное свойство
    openForWork: true, // необязательное свойство
    contactInfo: {
      // обязательное свойство
      email: 'abramov@example.com', // обязательное свойство
      phone: '+1234567890', // необязательное свойство
    },
    location: {
      // необязательное свойство
      city: 'Москва', // обязательное свойство
      country: 'Россия', // обязательное свойство
      address: 'Большая полянка 44', // необязательное свойство
    },
    interests: ['программирование', 'путешествия', 'фотография'], // необязательное свойство
  };

  return (
    <>
      <UserDescription user={userProfile} defaultPhoto={defaultUserPhoto} />
      <div className='main'>
        <ContactInfo contact={userProfile.contactInfo} />
        <Location location={userProfile.location} />
        <Interests interests={userProfile.interests} />
      </div>
    </>
  );
}

export default App;
