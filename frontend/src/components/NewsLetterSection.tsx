import {Box} from "@mui/material";
import React, {useState} from "react";
import {COLORS} from "../constants.ts";

const NewsLetterSection = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState('');

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  return (
    <Box bgcolor={COLORS.info} color={COLORS.white} py={'30px'}>
      <Box maxWidth={'1500px'} px={'50px'} mx={'auto'} display={'flex'} justifyContent={'flex-start'} gap={'50px'}>
        <Box maxWidth={'600px'} sx={{letterSpacing: '1px'}}>
          <Box fontSize={'26px'} fontWeight={600} mb={1}>Sign Up & Subscribe To Our Newsletter</Box>
          <Box fontSize={'14px'}>
            Subscribe to our latest newsletter to get news about special discounts & upcoming sales
          </Box>
        </Box>

        <Box>
          <Box component={'form'} color={COLORS.dark} display={'flex'} gap={2} alignItems={'center'}>
            <input
              value={email}
              onChange={handleEmailChange}
              type="email"
              placeholder="Your Email Address"
              style={{
                padding: '10px',
                backgroundColor: COLORS.white,
                borderRadius: '4px',
                border: 'none',
                width: '500px'
              }}
            />
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: COLORS.infoLighter,
                color: COLORS.dark,
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              SUBSCRIBE
            </button>
          </Box>

          {/* Confirmation Checkbox */}
          <Box mt={2} display={'flex'} justifyContent={'flex-start'} gap={1} alignItems={'center'}>
            <input type={'checkbox'} checked={isChecked} onChange={handleCheckboxChange}/>
            <button className={'cursor-pointer'} onClick={handleCheckboxChange} color={COLORS.white}>
              I agree to the terms and conditions and the privacy policy.
            </button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default NewsLetterSection;