
import Header from './components/Header'
import { Outlet } from 'react-router-dom'
import { SearchProvider } from "./components/SearchContext";
export default function Layout() {
  return <>
    <SearchProvider>
     <Header/>
     <Outlet/>
    </SearchProvider>
  </>
}
