import React, { useState } from 'react';
import SocialLinks from 'components/common/SocialLinks';
import styled from 'styled-components';
import { useMediaQuery } from 'helpers/hooks';
import { theme } from 'helpers/constants';
import Button from 'components/common/Button';
import Typography from 'components/common/Typography';
import { useForm } from 'react-hook-form';

const FormContainer = styled.form`
  width: ${props => (props.isMobileView ? '100%' : '60%')};
  display: flex;
  flex-direction: column;
  align-items: stretch;

  .field {
    padding: 1em;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    & > input {
      width: ${props => (props.isMobileView ? '100%' : '48%')};
      padding: 1rem;
      margin: 1%;
    }

    & > textarea {
      display: block;
      width: 98%;
      padding: 1em;
      margin: 0 auto;
      resize: vertical;
    }
  }
  hr {
    height: 5px;
    margin: 2rem;
  }
`;

const Status = styled.p`
  margin: .5rem 0 0;
  font-size: .85em;
  color: ${theme.colors.tertiary};
`;

const statusMessages = {
  sending: 'Sending…',
  sent: 'Thanks — your message is on its way.',
  failed: 'Could not send. Email me at ahmed.mahfoudh1991@gmail.com.',
};

const ContactForm = () => {
  const isMobileView = useMediaQuery(`(max-width: ${theme.breakpoints.md}px)`);

  const { register, handleSubmit, errors } = useForm();
  const [status, setStatus] = useState('idle');

  const onSubmit = async data => {
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...data }).toString(),
      });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <FormContainer onSubmit={handleSubmit(onSubmit)} isMobileView={isMobileView}>
      <input type="hidden" name="form-name" value="contact" />
      <p style={{ display: 'none' }}>
        <label htmlFor="bot-field">
          Do not fill this out
          <input id="bot-field" name="bot-field" />
        </label>
      </p>
      <div className="field">
        <input type="text" name="name" placeholder="Name" ref={register({ required: 'Please enter your name' })} />
        <input type="text" name="surname" placeholder="Last Name" ref={register({ required: 'Please enter your last name' })} />
      </div>
      <div className="field">
        <textarea rows="4" placeholder="Message" name="body" ref={register({ required: 'Please write a message' })} />
      </div>
      {
        (errors.name || errors.surname || errors.body) && (
          <Status>{errors.name?.message || errors.surname?.message || errors.body?.message}</Status>
        )
      }
      {
        statusMessages[status] && <Status role="status">{statusMessages[status]}</Status>
      }
      <div className="field">
        <Button
          text="Get In Touch"
          size="medium"
          padding={2}
          color="secondary"
          bgColor="tertiary"
          style={{
            width: '98%',
          }}
          type="submit"
        />
      </div>
      <div className="field">
        <Typography
          text="ahmed.mahfoudh1991@gmail.com"
          size="small"
          style={{
            marginRight: '1rem',
          }}
        />
        <Typography
          size="small"
          style={{
            marginRight: '1rem',
          }}
          text={<>Monastir, Tunisia | <a href="tel:+21628389519">+216 28 389 519</a></>}
        />
        <SocialLinks color="primary" />
      </div>
      <hr />
    </FormContainer>
  );
};

export default ContactForm;
