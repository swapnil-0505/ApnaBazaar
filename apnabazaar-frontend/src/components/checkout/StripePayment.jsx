import { Alert, AlertTitle, Skeleton } from '@mui/material'
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PaymentForm from './PaymentForm';
import { createStripePaymentSecret } from '../../store/actions';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const StripePayment = () => {
  const dispatch = useDispatch();
  const { clientSecret } = useSelector((state) => state.auth);
  const { totalPrice } = useSelector((state) => state.carts);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { user, selectedUserCheckoutAddress } = useSelector((state) => state.auth);

  const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

  if (!stripeKey) {
    return (
      <div className='max-w-lg mx-auto p-4 bg-red-100 border border-red-400 text-red-700 rounded'>
        <h3 className='font-bold'>Configuration Error</h3>
        <p>Stripe publishable key is missing. Please add VITE_STRIPE_PUBLISHABLE_KEY to your .env file.</p>
      </div>
    );
  }

  useEffect(() => {
    if (!clientSecret) {
    const sendData = {
      amount: Number(totalPrice) * 100,
      currency: "inr",
      email: user.email,
      name: `${user.username}`,
      address: selectedUserCheckoutAddress,
      description: `Order for ${user.email}`,
      metadata: {
        test: "1"
      }
    };
      dispatch(createStripePaymentSecret(sendData));
    }
  }, [clientSecret, dispatch, totalPrice, user, selectedUserCheckoutAddress]);

  if (isLoading) {
    return (
      <div className='max-w-lg mx-auto'>
        <Skeleton />
      </div>
    )
  }


  return (
    <>
      {clientSecret && typeof clientSecret === 'string' ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <PaymentForm clientSecret={clientSecret} totalPrice={totalPrice} />
        </Elements>
      ) : clientSecret ? (
        <div className='max-w-lg mx-auto p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded'>
          <p>Invalid client secret format. Expected string, got: {typeof clientSecret}</p>
        </div>
      ) : (
        <div className='max-w-lg mx-auto p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded'>
          <p>Loading payment information...</p>
        </div>
      )}
    </>
  )
}

export default StripePayment