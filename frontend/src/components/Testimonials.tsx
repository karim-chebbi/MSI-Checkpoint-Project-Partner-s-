import Box from "@mui/material/Box";
import UnderlinedHeading from "./UnderlinedHeading.tsx";

const testimonialsData = [
  {
    id: 1,
    name: "John Doe",
    feedback: "This service is amazing! I had a great experience.",
    detailedFeedback: "The team was very professional and attentive to my needs throughout the entire process. They communicated clearly, addressed my questions promptly, and delivered exceptionally. I would gladly recommend their services to friends and colleagues.",
    rating: 5,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_testimonial/views/img/testimonial-1.jpg'
  },
  {
    id: 2,
    name: "Jane Smith",
    feedback: "Very satisfied with the quality and support.",
    detailedFeedback: "The product exceeded my expectations in every regard. Its quality and performance surpassed what I anticipated, and the customer service team was exceptionally responsive and knowledgeable. They guided me through setup, and answered all of my questions promptly.",
    rating: 4,
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_testimonial/views/img/testimonial-2.jpg'
  },
  {
    id: 3,
    name: "Alice Johnson",
    feedback: "Highly recommend! Will use again.",
    rating: 5,
    detailedFeedback: "The service was quick and efficient from the initial inquiry to final delivery. I appreciated the team's attention to detail, timely updates, and dedication to quality. Their proactive communication and guidance made the entire process stress-free.",
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_testimonial/views/img/testimonial-3.jpg'
  },
  {
    id: 4,
    name: "Bob Brown",
    feedback: "Good service, but there is room for improvement.",
    rating: 3,
    detailedFeedback: "While the service was overall decent, I noticed a few areas where improvements could create a more seamless experience. Better communication regarding timelines, more thorough quality checks, and additional follow-up support would elevate the service and leave a stronger lasting impression.",
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_testimonial/views/img/testimonial-4.jpg'
  },
  {
    id: 5,
    name: "Charlie Davis",
    feedback: "Excellent! Exceeded my expectations.",
    rating: 5,
    detailedFeedback: "From start to finish, the service was exceptional and consistently exceeded my expectations. The team was attentive, knowledgeable, and efficient, guiding me through every step of the process. Their dedication to quality and customer satisfaction ensured a truly outstanding outcome.",
    image: 'https://demos.codezeel.com/prestashop/PRS21/PRS210518/default/modules/cz_testimonial/views/img/testimonial-5.jpg'
  }
]

export const Testimonials = () => {
  return (
    <Box my={5} px={'50px'}>
      <UnderlinedHeading label={'What Our Clients Say'}/>
      <Box display={'grid'} gridTemplateColumns={'repeat(3, 1fr)'} gap={2}>
        {testimonialsData.slice(0, 3).map((testimonial) => (
          <Box key={testimonial.id} border={'1px solid #e5e5e5'} p={5} borderRadius={2}>
            <Box fontWeight={500} fontSize={'18px'}>"{testimonial.feedback}"</Box>
            <Box my={3} color={'gray'} fontSize={'14px'} sx={{letterSpacing: '1px'}}>
              {testimonial.detailedFeedback || "No detailed feedback provided."}
            </Box>
            <Box display={'flex'} alignItems={'center'} mt={1} gap={2}>
              <img src={testimonial.image} alt={testimonial.name}
                   style={{width: '50px', height: '50px', borderRadius: '50%'}}/>
              <Box fontWeight={'bold'}>{testimonial.name}</Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default Testimonials;