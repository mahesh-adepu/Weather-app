import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import icon from '../assets/clouds.png'
import DateTime from "./DateTime";
import humidity from '../assets/humdity.png'
import wind from '../assets/wind.png'
import pressure from '../assets/pressure.png'
import temp from '../assets/feel.png'
import maxtemp from '../assets/high.png'
function Middle() {
    const [weather, setweather] = useState({
        icon:"https://openweathermap.org/img/wn/10d@2x.png",
        temp:"20",
        city:"paris",
        humidity:"30",
        speed: "20",
        pressure:"25",
        feelslike:"10",
        description:"overcast clouds",
        high:"35",
        low:"15"
    });

    function handlesubmit(e){
        e.preventDefault()
        let city = e.target.city.value
        if(!city){
            alert("please enter the city name")
            return
        }
         fetch("https://api.openweathermap.org/data/2.5/weather?q="+ city +"&units=metric&appid=1bd4675a6c3a845efa73f84fc76f9e8f")
            
        
        .then(response => {
            if(!response.ok){
                throw new Error()
            }
            console.log(response)
            return response.json()
         
        })
        .then(item =>{
            setweather(
                {
                    icon:"https://openweathermap.org/img/wn/"+ item.weather[0].icon + "@2x.png",
                    temp:item.main.temp,
                    city:item.name,
                    description: item.weather[0].description,
                    humidity:item.main.humidity,
                    speed: item.wind.speed,
                    pressure:item.main.pressure,
                    feelslike:item.main.feels_like,
                    high:item.main.temp_max,
                    low:item.main.temp_min,
                    

                })
            
        })
        .catch(error => {
            alert("unable to fetch the weather forecast")
        })
        }
    
    return (
        <>
          <div className="container">
        <div className="row align-items-center pt-5">
            <div className="col-lg-4 col-md-4 co-sm-12">
                <div className="weather-title">
                    <img src={icon} alt="" width="40"/>
                    <h5 className="text-white">Weather <span>Forecast</span></h5>
                </div>
            </div>
            <div className="col-lg-3 col-md-3 co-sm-12">
                <div className="search-input">
                <form className="d-flex" onSubmit={handlesubmit} >
        <input className="form-control me-2"  placeholder="Search City" name= "city"  />
        <button className="btn btn-outline-success" type="submit"  >Search</button>
           </form>
                </div>
          
                </div>
                <div className="col-lg-5 col-md-5 co-sm-12">
                    <div className="time">
                    <DateTime/>
                    </div>
            
                </div>
        </div>
      

            <div className="row align-items-center py-5">
                <h1 className='weather-today'>Today Overview</h1>
                <div className="col-lg-4 col-md-4 col-sm-12">
                    <div className="card-city">
                        <img className='cardimg' src={weather.icon} alt="" />
                        <hr className='line'/>
                        <h1 className='text-white text-center'>{Math.round(weather.temp)}°C</h1>
                        <h2 className='text-white text-center'>{weather.city}</h2>
                        <p className='text-white text-center'>{weather.description}</p>
                    </div>

                </div>
                <div className="col-lg-8 col-md-8 col-sm-12">
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg" src={wind} alt=""  width="50" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">Wind</h5>
                                            <p className="card-text-wind">{weather.speed}km/h</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">

                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg" src={humidity} alt=""  width="50" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">Humidity</h5>
                                            <p className="card-text-wind">{weather.humidity}%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                       

                    </div>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg" src={pressure} alt=""  width="50" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">Pressure</h5>
                                            <p className="card-text-wind">{weather.pressure}Pa</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">

                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg"  src={temp} alt=""  width="50" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">Feels_like</h5>
                                            <p className="card-text-wind">{weather.feelslike}°C</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                       

                    </div>

                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12">
                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg" src={maxtemp} alt=""  width="" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">  High</h5>
                                            <p className="card-text-wind">{Math.round(weather.high)}°C</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">

                            <div className="card-wind mb-3">
                                <div className="row g-0">
                                    <div className="col-lg-4 col-md-4 col-sm-12">
                                        <img className="cardimg"  src={maxtemp} alt=""  width="" />
                                    </div>
                                    <div className="col-lg-8 col-md-8 col-sm-12">
                                        <div className="card-body-wind">
                                            <h5 className="card-title-wind">Low</h5>
                                            <p className="card-text-wind">{Math.round(weather.low)}°C</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                       

                    </div>
                </div>
            </div>
            </div>
        </>
    )
}
export default Middle