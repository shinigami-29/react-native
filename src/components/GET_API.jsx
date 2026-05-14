import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const GET_API = () => {
  const [myData, setMyData] = useState('')
  useEffect(() => {
    // fetch('http://10.0.2.2:3000/users').then((res) =>{
    //   res.json().then((result) =>{
    //     console.log(result)
    //   })
    // })
    axios.get('http://10.0.2.2:3000/users').then((result) =>{
        // console.log(result.data)
        setMyData(result.data)
    })

  }, [])
  return (
    <View>
      <Text style={{ fontSize: 20, marginBottom: 20}}>GET API METHOD</Text>
      {
        myData.map((item) =>(
          <Text key={item.id}style={{ fontSize: 20, marginBottom: 20}}>{item.name}</Text>
        ))
      }
    </View>
  )
}

export default GET_API


// in GET API whenever to fecth data fro api we use http for that we use GET methiod
// whenever we fetch data from api we always should use useEffect() , this syntax fir that useEffect(() => {}) , in this if we uodate props ,
// state iy will called again , if i want to call one time only or when i mounted we put [] in that  useEffect(() => {}, []), aba je pani
// bairako hunxa chnage hos update hos aba useEffect call one time matra hunxa , agaian and again ahundaine
// aba api fecth garna two methid xa fetch and axios fetch old ho build nai hunxa  yo js ko methid ho ,tara aile use bairako bane ko axios ho
//  axios use garna hami le npm install garna parxa
// fetch use garne fetch('http://localhost:3000/users') yesto garne tara fetch ma hamilai return ma promise dinxa aba tyo resuve garna lai
// hami le .then() use garxau ani ,.then((yesma parameter thiparyo maile res diye je man lagyo tyo dida hunxa)
// fetch('http://localhost:3000/users').then((res) => {
// res.json().then((result) =>{  // aba respnse (res) garda data haru ke ma hunxa json format ma hunxa , aba malai mero application ma chaluana paryo 
        // console.log(result)   // bane yeslai json bata javascriptobject ma change garna paryo tesko lago res.json() garne aba yesma pani promise auxu
      // })                     // so we use .then() and give pareamter, aba emulatir ma nwtwork request fail banre error auxa, kina ki emulator le
  //  })                   // localhost tei system ko banera bhujera lina so localhost ko satta hami yo lekxau 10.0.2.2 (('http://localhost:3000/users') into ('http://10.0.2.2:3000/users')) 
                        //   now i will get data in console but in my case i have look in dev tool in emulator just opress crtl+m it will open option
                        // there is open dev tool it is like console to watch data
                        // it is fetch but is it too complicted this mcuh is jsut for get if we do for post,put it will get more problem ,
                        // to make more esay to feth data so we use axios firsy we have to istall axios and import also, to install we write 
                        // npm i axios in terminal of this folder, after install for axios fisrt we make state i,e usestate becox i want to store data in usestate then call in my appluaction
// axios.get('http://10.0.2.2:3000/users').then((result) =>{
        // console.log(result)
    // })  this much only when we fetch data to get we have changebthat json file but in axios it do automatically so axios.get(link).then((reslut) => {console.log(reslut)})
    // in this alsi we should put ('http://10.0.2.2:3000/users') not local host if we eant to post,put,delete just change axios.post,axios.put etc
    //  axios bata data get garda hamile parameter jun use garxau maile result use garko xu tesma .data chai harnu parxa console.log(result.data)
    // .data le ke garxa bane axios le dta fet gare paxi json format lai jsobject  auto ma change garera data bane  array baunxa 
    // ani sabai tyo data harulai  tyo dta array ko bitra store garxa nut if we do not put .data it provide data but give  thing that do  not need and our data will in somewhere middle
    // if we put .data then we get what are in data
    // but instad of console.log( ) i use setMyData in which all data will be sytore in MyData 
    //  note why did i write result beca i write result in then((result )) to pass that parameter, it same as passing data from parent to child 

    // aba  maile setMyData ma data store gare ana tyo data lai meroi application ma pani dekauna paryo so maile myData.map(),.map() le garxa
  // bane tyo data ma map/ khojxa map ko bitra parameter diya aba tei parameter bata call garne ho, ani text bitra {item(which parametr)},{item.name} 
  // garyo bane tesma bako name matra auxa , hamile sabai ta dekau mildaina hamile tesma bako array matra choose gare dekhaune josn
  // aba mero json ma id , name n email xa aba malai sabai id ko email dekhauna paryo bane ma {item.email} garxu aba apllicaytion ma sabai ko email matra auxu