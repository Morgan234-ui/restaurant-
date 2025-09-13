'use client'


import React, {useState} from 'react'


const BookingSection = () => {
    const [form, setForm] = useState({FullName: '', Address: '', PhoneNo: '', Email: '', ItemOrdered: ''})

    const {FullName, Address, PhoneNo, Email, ItemOrdered} = form
    console.log(form)

        const create = async (e) => {
            e.preventDefault()
            const submit = await fetch("api/listings/create", {
                method: 'POST',
                body: JSON.stringify(form)
            })
            const data = submit.json()
            console.log(data)
        }

  return (
        <React.Fragment>
            <main>
                {/* *312*100# cheat code for buying data in mtn  */}
            {/* Booking Section */}
                <section className="bookingSection">
                    <div className="bookingContent">
                        <div className="bookingForm">
                            <h2>Ready to Order Your Meal</h2>
                            <p>Secure your dates and let us take care of everything for you</p>

                            <form className='form' onSubmit={create}>
                                <div className="formRow">
                                    <div className="inputGroup">
                                        <label>FullName:</label>
                                        <input type="text" className='dateInput' value={FullName} onChange={e => setForm({...form, FullName: e.target.value })} id='FullName' name='FullName' placeholder='FullName' />
                                    </div>
                                    <div className="inputGroup">
                                        <label>Address:</label>
                                        <input type="text" className='dateInput' value={Address} onChange={e => setForm({...form, Address: e.target.value })} id='Address' name='Address' placeholder='Address' />
                                    </div>
                                    <div className="inputGroup">
                                        <label>PhoneNo:</label>
                                        <input type="number" className='dateInput' value={PhoneNo} onChange={e => setForm({...form, PhoneNo: e.target.value })} id='Phone No' name='PhoneNo' placeholder='PhoneNo' />
                                    </div>
                                    <div className="inputGroup">
                                        <label>Email:</label>
                                        <input type="text" className='dateInput' value={Email} onChange={e => setForm({...form, Email: e.target.value })} id='Email' name='Email' placeholder='Email' />
                                    </div>
                                    <div className="inputGroup">
                                        <label>ItemsOrdered:</label>
                                        <input type="text" className='dateInput' value={ItemOrdered} onChange={e => setForm({...form, ItemOrdered: e.target.value })} id='ItemOrdered' name='ItemOrdered' placeholder='ItemOrdered' />
                                    </div>
                                    <button type='submit' className='submitBtn'>Submit</button>
                                </div>
                            </form>
                        </div>
                        <div className="bookingImage">
                            <div className="sunliteRoom">
                                <img src="assets/images/properties/food1.jpg" alt="" />
                            </div>
                        </div>
                    </div>

                    <div className="finalSection">
                        <div className="finalImage">
                            <img src="assets/images/properties/food4.jpg" alt="" />
                        </div>
                        <div className="finalText">
                            <p>Your Perfect Oasis in the City</p>
                            <h2>Stylish comfort with modern touches and peaceful vibes</h2>
                            <p>Every dish is thoughfully designed to enhance your daily nutrition.
                                Your sanctuary awaits.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
  )
}

export default BookingSection