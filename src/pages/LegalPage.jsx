import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';

const LegalPage = () => {
  const { page } = useParams();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const companyName = 'TalentAI';
  const websiteUrl = 'talentai.com';
  const contactEmail = 'hello@talentai.com';
  const legalEmail = 'legal@talentai.com';
  const effectiveDate = 'January 1, 2024';

  const legalContent = {
    terms: {
      title: 'Terms of Service',
      lastUpdated: effectiveDate,
      content: [
        {
          heading: 'Agreement to Terms',
          text: `These Terms of Service govern your use of the website located at ${websiteUrl} and any related services provided by ${companyName}. By accessing ${websiteUrl}, you agree to abide by these Terms of Service and to comply with all applicable laws and regulations. If you do not agree with these Terms of Service, you are prohibited from using or accessing this website or using any other services provided by ${companyName}.`
        },
        {
          heading: 'Service Changes',
          text: `We, ${companyName}, reserve the right to review and amend any of these Terms of Service at our sole discretion. Upon doing so, we will update this page. Any changes to these Terms of Service will take effect immediately from the date of publication.`
        },
        {
          heading: 'Limitations of Use',
          text: 'By using this website, you warrant that you will not: modify, copy, prepare derivative works of, decompile, or reverse engineer any materials; remove any copyright notations; transfer materials to another person or mirror them on any other server; use the website in ways that abuse or disrupt our networks; transmit any harassing, indecent, obscene, fraudulent, or unlawful material; violate any applicable laws or regulations; send unauthorized advertising or spam; harvest user data without consent; or infringe on third parties\' privacy or intellectual property rights.'
        },
        {
          heading: 'Intellectual Property',
          text: `The intellectual property in the materials contained in this website are owned by or licensed to ${companyName} and are protected by applicable copyright and trademark law. We grant our users permission to download one copy of the materials for personal, non-commercial transitory use. This constitutes the grant of a license, not a transfer of title. This license shall automatically terminate if you violate any of these restrictions or the Terms of Service.`
        },
        {
          heading: 'User-Generated Content',
          text: 'You retain your intellectual property ownership rights over content you submit to us for publication on our website. We will never claim ownership of your content, but we do require a license from you in order to use it.'
        },
        {
          heading: 'Liability',
          text: `Our website and the materials on our website are provided on an \'as is\' basis. To the extent permitted by law, ${companyName} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property, or other violation of rights.`
        },
        {
          heading: 'Accuracy of Materials',
          text: `The materials appearing on our website are not comprehensive and are for general information purposes only. ${companyName} does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on this website.`
        },
        {
          heading: 'Links',
          text: `${companyName} has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement, approval or control by ${companyName} of the site. Use of any such linked site is at your own risk.`
        },
        {
          heading: 'Right to Terminate',
          text: 'We may suspend or terminate your right to use our website and terminate these Terms of Service immediately upon written notice to you for any breach of these Terms of Service.'
        },
        {
          heading: 'Severance',
          text: 'Any term of these Terms of Service which is wholly or partially void or unenforceable is severed to the extent that it is void or unenforceable. The validity of the remainder of these Terms of Service is not affected.'
        },
        {
          heading: 'Governing Law',
          text: 'These Terms of Service are governed by and construed in accordance with the laws of the United Kingdom. You irrevocably submit to the exclusive jurisdiction of the courts in that State or location.'
        }
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: effectiveDate,
      content: [
        {
          heading: 'Our Commitment to Privacy',
          text: `Your privacy is important to us. It is ${companyName}'s policy to respect your privacy and comply with any applicable law and regulation regarding any personal information we may collect about you, including across our website, ${websiteUrl}, and other sites we own and operate.`
        },
        {
          heading: 'Personal Information',
          text: 'Personal information is any information about you which can be used to identify you. This includes information about you as a person (such as name, address, and date of birth), your devices, payment details, and even information about how you use a website or online service.'
        },
        {
          heading: 'Information We Collect',
          text: 'Information we collect falls into two categories: "voluntarily provided" information and "automatically collected" information. Voluntarily provided information refers to any information you knowingly and actively provide us when using our services. Automatically collected information refers to any information automatically sent by your devices in accessing our products and services.'
        },
        {
          heading: 'Log Data',
          text: 'When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your device\'s Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details about your visit.'
        },
        {
          heading: 'Device Data',
          text: 'When you visit our website or interact with our services, we may automatically collect data about your device, such as: Device type, Operating system, and Unique device identifiers.'
        },
        {
          heading: 'Personal Information We May Collect',
          text: 'We may ask for personal information when you submit content to us or when you contact us, which may include: Name, Email, Social media profiles, Phone/mobile number, and Home/mailing address.'
        },
        {
          heading: 'Security of Your Personal Information',
          text: 'When we collect and process personal information, and while we retain this information, we will protect it within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.'
        },
        {
          heading: 'Children\'s Privacy',
          text: 'We do not aim any of our products or services directly at children under the age of 13 and we do not knowingly collect personal information about children under 13.'
        },
        {
          heading: 'Use of Cookies',
          text: 'We use "cookies" to collect information about you and your activity across our site. A cookie is a small piece of data that our website stores on your computer, and accesses each time you visit. Please refer to our Cookie Policy for more information.'
        },
        {
          heading: 'Changes to This Policy',
          text: 'At our discretion, we may change our privacy policy to reflect updates to our business processes, current acceptable practices, or legislative or regulatory changes. If we decide to change this privacy policy, we will post the changes here at the same link.'
        }
      ]
    },
    cookies: {
      title: 'Cookie Policy',
      lastUpdated: effectiveDate,
      content: [
        {
          heading: 'Cookie Policy Overview',
          text: `We use cookies to help improve your experience of our website at ${websiteUrl}. This cookie policy is part of ${companyName}'s privacy policy. It covers the use of cookies between your device and our site.`
        },
        {
          heading: 'Third-Party Services',
          text: 'We also provide basic information on third-party services we may use, who may also use cookies as part of their service. This policy does not cover their cookies.'
        },
        {
          heading: 'Cookie Preferences',
          text: `If you don't wish to accept cookies from us, you should instruct your browser to refuse cookies from ${websiteUrl}. In such a case, we may be unable to provide you with some of your desired content and services.`
        },
        {
          heading: 'What is a Cookie?',
          text: 'A cookie is a small piece of data that a website stores on your device when you visit. It typically contains information about the website itself, a unique identifier that allows the site to recognise your web browser when you return, additional data that serves the cookie\'s purpose, and the lifespan of the cookie itself.'
        },
        {
          heading: 'Cookie Usage',
          text: 'Cookies are used to enable certain features (e.g. logging in), track site usage (e.g. analytics), store your user settings (e.g. time zone, notification preferences), and to personalize your content (e.g. advertising, language).'
        },
        {
          heading: 'Types of Cookies',
          text: 'We use different types of cookies: Essential Cookies (necessary for the website to function), Analytics Cookies (to count visits and traffic sources), Functional Cookies (for enhanced functionality and personalisation), and Marketing Cookies (set by advertising partners to build a profile of your interests).'
        },
        {
          heading: 'Managing Your Cookie Preferences',
          text: 'You have the right to decide whether to accept or reject cookies on our Website. You can manage your cookie preferences in our Cookie Consent Manager. Essential cookies cannot be rejected as they are strictly necessary to provide you with the services on our Website.'
        },
        {
          heading: 'Browser Settings',
          text: 'You may also be able to set or amend your cookie preferences by managing your web browser settings. As each web browser is different, please consult the instructions provided by your web browser (typically in the "help" section).'
        },
        {
          heading: 'Impact of Disabling Cookies',
          text: 'If you choose to refuse or disable cookies you may still use the Website, though some of the functionality of the Website may not be available to you.'
        },
        {
          heading: 'Policy Updates',
          text: 'We may update this Cookie Policy from time to time to reflect any changes to the cookies and related technologies we use, or for other operational, legal or regulatory reasons. Each time you use our Website, the current version of the Cookie Policy will apply.'
        }
      ]
    },
    return: {
      title: 'Returns Policy',
      lastUpdated: effectiveDate,
      content: [
        {
          heading: 'Returns Overview',
          text: 'We understand that there may be situations where you need to request a refund or return for our fitness services. We aim to make the returns process as simple and transparent as possible.'
        },
        {
          heading: 'Digital Services Returns',
          text: 'As we provide digital fitness services including workout programs and nutrition tracking, our returns policy differs from traditional physical product returns.'
        },
        {
          heading: 'Eligible for Refund',
          text: 'The following situations are eligible for refund: Service not delivered within the promised timeframe, Technical errors preventing service activation, Duplicate purchases made in error, Incorrect service type purchased (if reported within 24 hours), Service quality issues that cannot be resolved.'
        },
        {
          heading: 'Not Eligible for Refund',
          text: 'The following are not eligible for refund: Services that have been fully consumed or activated, Change of mind after service activation, Services purchased more than 30 days ago, Issues caused by third-party platforms beyond our control.'
        },
        {
          heading: 'Return Process',
          text: `To request a refund or report an issue with your service: 1) Contact our support team at ${contactEmail} within 30 days of purchase, 2) Provide your order number and detailed explanation of the issue, 3) Include any relevant screenshots or error messages, 4) Our team will review your request within 24-48 hours.`
        },
        {
          heading: 'Refund Processing',
          text: 'Once your refund request is approved: Refunds will be processed to the original payment method, Processing time is typically 5-10 business days, You will receive a confirmation email once the refund is initiated, Bank processing times may vary depending on your financial institution.'
        },
        {
          heading: 'Service Credits',
          text: 'In some cases, we may offer service credits instead of refunds. Credits can be applied to future purchases, do not expire and are transferable, and may be offered at a higher value than the refund amount.'
        },
        {
          heading: 'Dispute Resolution',
          text: 'If you\'re not satisfied with our resolution: 1) Request escalation to a senior support manager, 2) Provide additional documentation if needed, 3) Allow 3-5 business days for review, 4) Final decisions will be communicated via email.'
        },
        {
          heading: 'Response Time',
          text: `${companyName} Support Team responds within 24 hours during business days.`
        }
      ]
    }
  };

  const currentContent = legalContent[page] || legalContent.terms;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="container mx-auto px-8 md:px-12 lg:px-20 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-8 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">{currentContent.title}</h1>
          </div>

          <p className="text-gray-600 mb-8">Last updated: {currentContent.lastUpdated}</p>

          <div className="space-y-6">
            {currentContent.content.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gray-50 border border-gray-200 rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  {section.heading}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {section.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Questions?</h3>
            <p className="text-gray-600">
              If you have any questions about our {currentContent.title.toLowerCase()}, please contact us at{' '}
              <a href={`mailto:${page === 'return' ? contactEmail : legalEmail}`} className="text-blue-600 hover:text-blue-700 font-medium">
                {page === 'return' ? contactEmail : legalEmail}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LegalPage;