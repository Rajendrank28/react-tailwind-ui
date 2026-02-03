import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const users=[
    {
      img:'https://images.unsplash.com/photo-1769109002985-c0ff65466052?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Zendesk helps businesses manage customer conversations across chat, email, and phone in one unified dashboard.Its smart automation and analytics improve response time and customer satisfaction.',
      color:'pink',
      tag:'satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1769544513344-219557efdd99?w=600',
      intro:'Freshdesk offers an easy-to-use helpdesk solution with ticketing, AI chatbots, and self-service tools.It enables teams to resolve issues faster while delivering a smooth customer experience.',
      color:'blue',
      tag:'underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1769114474398-a7aef0625ef0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D',
      intro:'Salesforce Service Cloud provides enterprise-grade customer support with powerful CRM integration and automation.It helps companies deliver personalized service at scale and build long-term customer relationships.',
      color:'green',
      tag:'unserved'
    },
    {
      img:'https://images.unsplash.com/photo-1769114474398-a7aef0625ef0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D',
      intro:'Salesforce Service Cloud provides enterprise-grade customer support with powerful CRM integration and automation.It helps companies deliver personalized service at scale and build long-term customer relationships.',
      color:'amber',
      tag:'unserved'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2/>
    </div>
  )
}

export default App