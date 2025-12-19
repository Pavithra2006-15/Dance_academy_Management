import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styled from 'styled-components'

const ContactsContainer = styled.div`
  padding: 2rem 0;
  min-height: 80vh;
`

const Header = styled.div`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  text-align: center;
`

const ContactsList = styled.div`
  background: var(--ivory);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
`

const ListHeader = styled.div`
  background: var(--earthy-brown);
  color: var(--ivory);
  padding: 1rem;
  font-weight: 600;
`

const ContactItem = styled.div`
  padding: 1rem;
  border-bottom: 1px solid var(--warm-beige);
  
  &:last-child {
    border-bottom: none;
  }
`

const ActionButton = styled.button`
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8rem;
  background: var(--earthy-brown);
  color: white;
  
  &:hover {
    opacity: 0.8;
  }
`

const AdminContacts = () => {
  const [contacts, setContacts] = useState([])
  const [replyMessage, setReplyMessage] = useState('')
  const [selectedContact, setSelectedContact] = useState(null)

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contact')
      setContacts(response.data)
    } catch (error) {
      console.error('Error fetching contacts:', error)
    }
  }

  const handleReply = (contact) => {
    setSelectedContact(contact)
    setReplyMessage('')
  }

  const sendReply = async () => {
    if (!replyMessage.trim()) return
    
    try {
      await axios.post(`http://localhost:5000/api/contact/${selectedContact._id}/reply`, {
        reply: replyMessage
      })
      alert('Reply sent successfully!')
      setSelectedContact(null)
      setReplyMessage('')
      fetchContacts()
    } catch (error) {
      console.error('Error sending reply:', error)
      alert('Failed to send reply')
    }
  }

  return (
    <ContactsContainer>
      <div className="container">
        <Header>
          <h1>Contact Messages</h1>
          <p>Manage user inquiries and send replies</p>
        </Header>

        <ContactsList>
          <ListHeader>
            User Messages & Inquiries
          </ListHeader>
          
          {contacts.map((contact) => (
            <ContactItem key={contact._id}>
              <div style={{marginBottom: '1rem'}}>
                <strong>{contact.name}</strong> - {contact.email}<br />
                <small style={{color: 'var(--light-text)'}}>
                  {new Date(contact.createdAt).toLocaleDateString()}
                </small>
              </div>
              <p style={{marginBottom: '1rem', color: 'var(--light-text)'}}>{contact.message}</p>
              {contact.reply && (
                <div style={{
                  marginBottom: '1rem', 
                  padding: '0.5rem', 
                  background: 'var(--warm-beige)', 
                  borderRadius: '5px'
                }}>
                  <strong>Reply:</strong> {contact.reply}
                </div>
              )}
              <ActionButton onClick={() => handleReply(contact)}>
                Reply
              </ActionButton>
            </ContactItem>
          ))}
          
          {contacts.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--light-text)' }}>
              No messages found
            </div>
          )}
        </ContactsList>

        {selectedContact && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              background: 'var(--ivory)',
              padding: '2rem',
              borderRadius: '10px',
              maxWidth: '500px',
              width: '90%'
            }}>
              <h3>Reply to {selectedContact.name}</h3>
              <p style={{margin: '1rem 0', color: 'var(--light-text)'}}>
                Original: {selectedContact.message}
              </p>
              <textarea
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Type your reply..."
                style={{
                  width: '100%',
                  height: '100px',
                  padding: '0.5rem',
                  border: '1px solid var(--warm-beige)',
                  borderRadius: '5px',
                  marginBottom: '1rem'
                }}
              />
              <div style={{display: 'flex', gap: '1rem'}}>
                <button onClick={sendReply} style={{
                  background: 'var(--earthy-brown)',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>Send Reply</button>
                <button onClick={() => setSelectedContact(null)} style={{
                  background: 'var(--primary-maroon)',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ContactsContainer>
  )
}

export default AdminContacts