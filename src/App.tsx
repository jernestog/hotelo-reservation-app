
import { DataContextProvider } from "./context/DataContextProvider"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { HotelMain } from "./views/HotelMain"


const  App = () => {

  const queryClilent = new QueryClient;
  

  return (
    <DataContextProvider>
      <QueryClientProvider client={queryClilent}>
        <div className="App" >
            <HotelMain/>
        </div>
      </QueryClientProvider>
    </DataContextProvider>
  )
}

export default App
