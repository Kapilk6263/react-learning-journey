import React from 'react'

const Profile = () => {
  return (
    <div>
      <ProfileCard 
      name="kapil"
       age={21} 
       greeting={
        <div>
            <strong>Hello kapil,keep learning react </strong>
        </div>
       }
      >
      <p>Hobbies : Gaming ,swimming,gym</p>
      <button>Contact</button>
      </ProfileCard>

       <ProfileCard 
      name="Rohit"
       age={22} 
       greeting={
        <div>
            <strong>Hello rohit,keep doing farming </strong>
        </div>
       }
      >
      <p>Hobbies : talking ,swimming</p>
      <button>Contact</button>
      </ProfileCard>
    </div>
  )
}

export default Profile


function ProfileCard(props){
    //destructuring 
    const {name ,age,greeting,children }=props;

    return(
        <>
        <h2>Name:{name}</h2>
        <p>Age:{age}</p>
        <p>{greeting}</p>
        <div>{children}</div>
        </>
    )
} 