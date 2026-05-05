import './App.css'
import { Route, Routes } from 'react-router-dom'
import Bubble from './Compontents/Algorithms/SortingAlgos/bubblesort/bubble'
import NavBar from './Compontents/NavBar/NavBar'
import HomeApp from './Compontents/Home/Home'
import InsertionSortVisualizer from './Compontents/Algorithms/SortingAlgos/Insertionsort/InsertionSortVisualizer'
import SelectionSortVisualizer from './Compontents/Algorithms/SortingAlgos/selectionsort/SelectionSortVisualizer'
import MergeSortVisualizer from './Compontents/Algorithms/SortingAlgos/mergesort/Mergesort'
import LinearSearch from './Compontents/Algorithms/SearchingAlgos/Linearsearch/LinearSearch'
import BinarySearch from './Compontents/Algorithms/SearchingAlgos/Binarysearch/BinarySearch'
import BFS from './Compontents/Algorithms/GraphsAndTrees/BFS/BFS'
import DFS from './Compontents/Algorithms/GraphsAndTrees/DFS/DFS'

function App() {
  return (
    <>
    <NavBar/>
     <Routes>
      <Route path='/' element={<HomeApp/>}/>
      <Route path='bubble' element={<Bubble/>} />
      <Route path='insert' element={<InsertionSortVisualizer/>} />
      <Route path='select' element={<SelectionSortVisualizer/>} />
      <Route path='merge' element={<MergeSortVisualizer/>} />
      <Route path='linear' element={<LinearSearch/>}/>
      <Route path='binary' element={<BinarySearch/>}/>
      <Route path='BFS' element={<BFS/>}/>
      <Route path='DFS' element={<DFS/>}/>
     </Routes>
    </>
  )
}

export default App
