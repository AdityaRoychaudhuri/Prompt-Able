import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import Provide from '@/components/Provide'

export const metadata = {
    title: "Prompt-Able",
    description: "Discover the right way to write AI prompts"
}

const Layout = ({ children }) => {
  return (
    <html>
        <body>
            <Provide>
                <div className='main'>
                    <div className='gradient'/>
                </div>

                
                <main className='app'>
                    <Navbar/>
                    {children}
                </main>
            </Provide>
        </body>
    </html>
  )
}

export default Layout
