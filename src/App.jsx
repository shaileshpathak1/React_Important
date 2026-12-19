import { useState } from 'react'

import {BrowserRouter,Routes,Route} from 'react-router-dom'
 import Filter from './components/Search_filter_with_API_integration/filter'

 import Todo from './components/Todo_app/todo'
 import Circle from './components/circle/circle'
 import Pagination from './components/pagination/pagination'
 import Shop from './components/Shopping_Cart/shop'

import SearchwithDelay from './components/Custom_Debounce_hook/serchapi'
import Counter from './components/Counter/counter'
import Multiform from './components/Multiform/multiform'
import Stopwatch from './components/Stopwatch/stopwatch'
import Callapi from './components/Api_Custom_hook/callapi'
import Checkbox from './components/Checkbox_Select_All _Deselect All/checkbox'
import Password from './components/toggle_password/password'

function App() {
 

  return (
    <>
<h1>wellcome homePage</h1>

    <BrowserRouter>
    <Routes>
    <Route path='/password' element={<Password/>}/>  
    <Route path='/checkbox' element={<Checkbox/>}/>  
    <Route path='/callapi' element={<Callapi/>}/>  
    <Route path='/form' element={<Multiform/>}/> 
    <Route path='/search' element={<SearchwithDelay/>}/>     
    <Route path='/shop' element={<Shop/>}/>   
    <Route path='/pagination' element={<Pagination/>}/>       
    <Route path='/circle' element={<Circle/>}/>
    <Route path='/filter' element={<Filter/>}/>
    <Route path='/todo' element={<Todo/>}/> 
    <Route path='/counter' element={<Counter/>}/> 
    <Route path='/stopwatch' element={<Stopwatch/>}/> 


    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
