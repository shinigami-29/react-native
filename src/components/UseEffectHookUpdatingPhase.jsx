import { View, Text, Button } from 'react-native'
import React, { useEffect, useState } from 'react'

//  this is for state
const UseEffectHookUpdatingPhase = () => {
    const [counter, setCounter]=useState(0);
    const [score, setScore]=useState(20);
    // useEffect(() => {
    //     console.log('im a useEffect Hook')
    // },[counter, score] )
    // useEffect(() => {
    //     console.log('Counter ko')
    // },[counter] );
    // useEffect(() => {
    //     console.log('Score ko')
    // },[score] );
    // ban yesma [] kali haryo ki comsloe ko one time axua aba mero ma ata score and counter xa maile [counter] halele aba eulator ma
    // ma score lai click garxu ome time matra tara maile counter button lai click teti kera consloe ko reapeat hunxa ,
    // aba maile counter ko sata score [score] hare bane counter ko ome time scre clik gare bane many time hunxas , if we want to put both just put ,
    // [counter , score] or u can make same for score
  return (
    <View>
      <Text style={{ fontSize: 20, marginBottom: 10}}>
        UseEffect Hook</Text>
      <Text style={{ fontSize: 20, marginBottom: 10}}>
        Counter: {counter}</Text>
      <Text style={{ fontSize: 20, marginBottom: 10}}>
        Score: {score}</Text>
        <Button title="counter" onPress={() => setCounter(counter + 1)}/>
        <Button title="Score" onPress={() => setScore(score + 5)}/>
            <InfoDetails count={counter} points={score}/>
    </View>
  )
}

// now this is for props 
// now we can also put useState in props done  in   <InfoDetails/>
{/* <InfoDetails counter={counter} points={score}/> abs maile yesma pass gare 
    aba get pani garna parto so we const InfoDetails = ({count ,points})  yesri get garme  it is alos claeed deconstruct*/}
const InfoDetails = ({count ,points}) => {
    useEffect(() => {
        console.log('i m child componenet')
    }, [count])
    return(
        <View>
            <Text style={{ fontSize: 20, marginBottom: 10}}>
                Info Detail
            </Text>
            <Text style={{ fontSize: 20, marginBottom: 10}}>
                Count: {count}
            </Text>
            <Text style={{ fontSize: 20, marginBottom: 10}}>
               Points: {points}
            </Text>
        </View>
    )
}
 
export default UseEffectHookUpdatingPhase