## correction on landing page, donation page and additional pages inserted

the landing page's hero should be an auto slider, timed to 5 secs autoslide, 3 slides. Each slider has: image background, h1 text, p text as accompagning the h1 text, two action buttons (the first being the buttons specific to that slider and the second being the 'eplore campaigns buttons all sliders wil have)

- slide 1: `Start a joyfind slider, btn specific to this slider 'start a joyfund'. H1 text, p text and image should be gotten from inspiration via https://joy-fund.com/fr/about#why-joyfund-matters.`
- slide 2: `Share a drink slider, btn specific to this slider 'share a drink'. H1: 'Share a dink with a pregnant woman today.' p: 'You don't have to be wealthy, 500 FCFA today can change a life' | 'One person sharing the value of one drink may seem small. Thousands of us sharing one can become something powerful.'`
- slide 3: `The current hero with same content. Only change is on the button value`

Each page specific btn will lead to a page dedicated for these. We'll thus have to set up the share a drink campaig so it has a campagin details page and the btn on slider 2 will lead here.

# 1 For slider 1, the btn will lead the users to a presentation page where they have all information about starting a campaign, both images, videos, stats of impact created and throughout the pae, at least 3 btns to prompt them to start their own joyfund then and there. If the user already has an account and is logged in, he is taken directly to the campaign creation page. Else, he is taken to the login page. If he has no account, he is prompted to creat one.

# 2 For slide 3, the user is taken to the donation page. We'll twitch the donation worflow in such a way that, there should be but one button, 'Submit donation'. All the 4 donation steps should happen in a single screen no next or previous btn. The steps are handled by a flow or progress bar, that connects the step numbers (1)-----(2)-----(3)------(4) the bar turning green truquoise as well as the step number as the user progresses, with the content of the current step appearing on screen automatically when user gets there. The simulation for this prototype must be deep as in simulate a real transaction, so ask all inputs necessary depending on the payment medium for instance(if by mtn mobile money, ask phon number, if by credit card, ask relevant credit card details etc).

\*\*\* I am wondering if the donation should indeed be a seperate page or a modal that opens on the current page. If we are to go for a modal, it can be screen centered (my preference) or sidebar type.

for the payment simulation, it should be seamless as behave as though it were a real payment. no mention of simulation or not real or anything of the sort should feature. even though there is no backend or api to really make a payment, there should be a json that stores all possible outcomes of a payment attempt and the simulation will randomly select a case on payment click and act accordingly, with a success or failure or any other case message toast, loading states etc.
