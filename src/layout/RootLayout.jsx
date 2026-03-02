import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import SceneBackground from '@/components/shared/SceneBackground'

const RootLayout = () => {
    return (
        <>
            <SceneBackground />
            <div
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    zIndex: 10,
                }}
            >
                <Navbar />
                <main style={{ flex: 1, paddingTop: 64 }} id="main-content">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </>
    )
}

export default RootLayout
