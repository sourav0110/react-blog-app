import React from 'react'
import { Link } from 'react-router'
import { useSelector} from 'react-redux'
import { useNavigate } from 'react-router'
import {Container, Logo, LogoutBtn} from '../index'

function Header() {
  const authStatus =useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]
  return (
    <div>
      <header className='py-3 shadow bg-gray-500 ' >
        <Container>
          <nav className='flex items-center w-full'>
            <div className='mr-4'>
              <Link to="/">
              <Logo width='70px'/>
              </Link>
            </div>
            <ul className='ml-auto flex items-center space-x-2'>
              {navItems.map((item) =>(
                item.active ? (
                  <li key={item.name}>
                    <button onClick={() => navigate(item.slug)}
                      className='inline-block px-4 py-2 transition duration-200 hover:bg-blue-100 rounded-full'>
                      {item.name}
                    </button>
                  </li>
                ) : null
              ))}
              {authStatus && (
                <li>
                  <LogoutBtn/>
                </li>
              )}
            </ul>
          </nav>
        </Container>
      </header>
    </div>
  )
}

export default Header
