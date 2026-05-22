import React from 'react'


const Contact = () => {
  const handleFormSubmit = (formData) => {
        // console.log(formData.entries());
        const formInputData = Object.fromEntries(formData.entries());
  }
  return (
     <section className='section-contact'>
      <h2 className='container-title'>Contact Us</h2>

    <div className='contact-wrapper container'>
      <form action={handleFormSubmit}>
        <input type="text" name="username" required placeholder='Enter Name' autoComplete='false' className='form-control'/>
        <input type="email" name="email" required placeholder='Enter E-mail id' autoComplete='false' className='form-control'/>
        <textarea type='text' required className='form-control' name="message" rows='10'></textarea>
        <button type='submit' value='send'>Send</button>
      </form>
      </div>
     </section>
   
  )
}

export default Contact
