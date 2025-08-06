import React from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "../../components/ui/card";
import { NewsletterDialog } from "../../components/NewsletterDialog";
import { SpeakerDialog } from "../../components/SpeakerDialog";
import { HostEventDialog } from "../../components/HostEventDialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { CityDialog } from "../../components/CityDialog";
import { Navbar } from "../../components/Navbar";

export const LandingPage = (): JSX.Element => {
  const [newsletterOpen, setNewsletterOpen] = React.useState(false);
  const [speakerOpen, setSpeakerOpen] = React.useState(false);
  const [hostEventOpen, setHostEventOpen] = React.useState(false);
  const [cityOpen, setCityOpen] = React.useState(false);

  // Data for action cards
  const actionCards = [
    {
      id: 1,
      title: "JOIN NEWSLETTER",
      bgColor: "bg-[#2a5d67]",
      hoverBg: "hover:bg-[#1d4249]",
      imageSrc: "https://iili.io/3XBltBR.png",
      imageWidth: "w-[290px]",
      imageHeight: "h-[290px]",
      imageLeft: "left-[53px]",
      titleSize: "text-[42px]",
      titleLeft: "left-0",
      mobileImageSize: "w-[280px] h-[280px]",
      mobileImageTop: "top-[-40px]",
      cardHeight: "h-[328px]",
      imageTop: "top-0",
      contentTop: "top-[114px]",
    },
    {
      id: 2,
      href: "#speaker",
      title: "BECOME A SPEAKER",
      bgColor: "bg-[#d7795d]",
      hoverBg: "hover:bg-[#c25d41]",
      imageSrc: "/speakerbackgroundremoved-1.png",
      imageWidth: "w-[286px]",
      imageHeight: "h-[286px]",
      imageLeft: "left-[55px]",
      titleSize: "text-[42px]",
      titleLeft: "left-0",
      mobileImageSize: "w-[322px] h-[322px]",
      mobileImageTop: "top-[-40px]",
      cardHeight: "h-[311px]",
      imageTop: "top-0",
      contentTop: "top-[99px]",
    },
    {
      id: 3,
      href: "#host",
      title: "HOST AN EVENT",
      bgColor: "bg-[#C89F56]",
      hoverBg: "hover:bg-[#b18c49]",
      imageSrc: "/projector.png",
      imageWidth: "w-[186px]",
      imageHeight: "h-[186px]",
      imageLeft: "left-[105px]",
      titleSize: "text-[42px]",
      titleLeft: "left-0",
      mobileImageSize: "w-[270px] h-[270px]",
      mobileImageTop: "-translate-y-[50%] top-[40%]",
      cardHeight: "h-[231px]",
      imageTop: "top-0",
      contentTop: "top-[18px]",
    },
    {
      id: 4,
      href: "#city",
      title: "BRING TO YOUR CITY",
      bgColor: "bg-[#3b2f2f]",
      hoverBg: "hover:bg-[#2a2222]",
      imageSrc: "https://iili.io/3XBHx2e.png",
      imageWidth: "w-[180px]",
      imageHeight: "h-[180px]",
      imageLeft: "left-[110px]",
      titleSize: "text-[42px]",
      titleLeft: "left-0",
      mobileImageSize: "w-[270px] h-[270px]",
      mobileImageTop: "-translate-y-[50%] top-[45%]",
      cardHeight: "h-[222px]",
      imageTop: "top-0",
      contentTop: "top-[9px]",
    },
  ];

  return (
    <main className="bg-[#f6f0d5] flex flex-row justify-center w-full">
      <Helmet>
        <title>The Social Study | Lectures in Bars and Breweries</title>
        <meta name="description" content="Join intimate 60-minute lectures by professors, experts, and storytellers in bars and breweries across multiple cities. Educational talks over drinks in a casual setting. No slides, no homework - just interesting ideas and great conversations." />
        <meta name="theme-color" content="#f6f0d5" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow, snippet, archive" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="lectures in bars, educational events, talks in bars, professors, intellectual discussions, social learning, brewery events, adult education, thought-provoking talks, academic talks, casual learning" />
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="alternate" hrefLang="en" href="https://thesocial.study" />
        
        <meta property="og:title" content="The Social Study - Lectures in Bars and Breweries" />
        <meta property="og:description" content="Join intimate 60-minute lectures by professors, experts, and storytellers in bars and breweries across multiple cities. Educational talks over drinks in a casual setting." />
        <meta property="og:image" content="https://iili.io/3XoBHRp.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:url" content="https://thesocial.study" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="The Social Study" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Social Study - Lectures in Bars and Breweries" />
        <meta name="twitter:description" content="Join intimate 60-minute lectures by professors, experts, and storytellers in bars and breweries across multiple cities." />
        <meta name="twitter:image" content="https://iili.io/3XoBHRp.png" />
        <meta name="twitter:site" content="@thesocial.study" />
        <meta name="twitter:creator" content="@thesocial.study" />
        <meta name="twitter:image:alt" content="The Social Study Logo - Thought-Provoking Talks Over Drinks" />
        
        <meta name="msapplication-TileColor" content="#f6f0d5" />
        <meta name="msapplication-TileImage" content="https://iili.io/3XoBHRp.png" />
        <link rel="canonical" href="https://thesocial.study" />
        <meta name="language" content="en" />
        <meta name="author" content="The Social Study" />
        <meta name="revisit-after" content="7 days" />
        
        <link rel="preload" href="https://fonts.googleapis.com/css?family=Baloo+2:800|Patrick+Hand:400" as="style" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "The Social Study",
            "alternateName": "Lectures in Bars and Breweries",
            "url": "https://thesocial.study/",
            "description": "Join intimate 60-minute lectures by professors, experts, and storytellers in bars and breweries. Educational talks over drinks in a casual setting.",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://thesocial.study/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "The Social Study",
            "url": "https://thesocial.study",
            "description": "Educational events featuring 60-minute lectures by professors, experts, and storytellers in bars and breweries across multiple cities",
            "foundingDate": "2024",
            "contactPoint": {
              "@type": "ContactPoint",
              "email": "contact@thesocial.study",
              "contactType": "customer service"
            },
            "logo": {
              "@type": "ImageObject",
              "url": "https://thesocial.study/cloudsocial-1.png",
              "width": "524",
              "height": "524",
              "caption": "The Social Study Logo"
            },
            "image": {
              "@type": "ImageObject",
              "url": "https://thesocial.study/cloudsocial-1.png",
              "width": "524",
              "height": "524"
            },
            "sameAs": [
              "https://www.instagram.com/thesocial.study/",
              "https://www.tiktok.com/@thesocial.study"
            ],
            "slogan": "Thought-Provoking Talks Over Drinks",
            "audience": {
              "@type": "Audience",
              "audienceType": "Adults interested in learning and intellectual discussions"
            },
            "knowsAbout": [
              "Educational Events",
              "Public Speaking",
              "Adult Learning",
              "Entertainment",
              "Intellectual Discussions"
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "The Social Study - Lectures in Bars and Breweries",
            "url": "https://thesocial.study",
            "description": "Join intimate 60-minute lectures by professors, experts, and storytellers in bars and breweries across multiple cities.",
            "inLanguage": "en-US",
            "isPartOf": {
              "@type": "WebSite",
              "name": "The Social Study",
              "url": "https://thesocial.study"
            },
            "mainEntity": {
              "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is The Social Study?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Talks from professors, experts, and great storytellers—hosted in bars. No slides. No homework. Just interesting ideas in a casual setting."
                }
              },
              {
                "@type": "Question",
                "name": "How do I buy tickets?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We send out a newsletter when tickets go on sale. To avoid missing out, sign up above. We also post on Instagram. Each event is capped at 50 people."
                }
              },
              {
                "@type": "Question",
                "name": "What happens at a Social Study event?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "One speaker. A 60-minute talk, followed by 20 minutes of Q&A. A good crowd. A drink or two. Time to hang out."
                }
              }
            ]
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EventSeries",
            "name": "The Social Study Events",
            "description": "Regular series of 60-minute lectures by professors, experts, and storytellers in bars and breweries",
            "organizer": {
              "@type": "Organization",
              "name": "The Social Study"
            },
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "eventStatus": "https://schema.org/EventScheduled",
            "location": {
              "@type": "Place",
              "name": "Various Bars and Breweries"
            },
            "url": "https://thesocial.study",
            "image": "https://thesocial.study/cloudsocial-1.png"
          })}
        </script>
        <link rel="icon" type="image/png" href="/globe-1.png" />
        <link rel="apple-touch-icon" href="/globe-1.png" />
        <style>
          {`@import url("https://fonts.googleapis.com/css?family=Baloo+2:800|Patrick+Hand:400");`}
        </style>
      </Helmet>
      <Navbar />
      <div className="bg-[#f6f0d5] w-full max-w-[1248px] relative overflow-x-hidden">
        <div className="relative w-full max-w-[1001px] mx-auto px-4 sm:px-9">
          {/* Hero Section */}
          <header className="relative w-full h-[600px] sm:h-[784px]">
            <div className="relative w-full h-full flex flex-col items-center">
              {/* Logo and Description */}
              <div className="relative w-full flex justify-center">
                <img
                  className="w-[300px] h-[300px] sm:w-[524px] sm:h-[524px] object-contain mt-[18px]"
                  alt="The Social Study Logo"
                  src="/cloudsocial-1.png"
                  loading="eager"
                  fetchpriority="high"
                />
              </div>

              <img
                className="absolute w-[236px] h-[236px] sm:w-[428px] sm:h-[428px] top-[167px] sm:top-[247px] right-[-40px] sm:right-[50px] object-contain z-10"
                alt="Globe"
                src="https://iili.io/3XqiVIe.png"
                loading="lazy"
              />

              <div
                className="absolute w-[calc(100%-2rem)] sm:w-[556px] top-[273px] sm:top-[457px] px-0 sm:px-0 sm:left-[80px] [font-family:'Patrick_Hand',Helvetica] font-normal text-black text-[40px] sm:text-[44px] tracking-[-0.84px] leading-[1.2] text-left mb-16 sm:mb-32 sm:whitespace-normal"
              >
                <span className="sm:hidden whitespace-pre-line leading-[1.1] relative z-30">
                  60-minute{'\n'}lectures by{'\n'}professors, experts,{'\n'}and storytellers in{'\n'}bars and breweries
                </span>
                <span className="hidden sm:inline whitespace-pre-line leading-[1.1] relative z-30">
                  60-minute{'\n'}lectures by professors,{'\n'}experts, and storytellers in{'\n'}bars and breweries
                </span>
              </div>

              <img
                className="absolute w-[300px] h-[300px] sm:w-[524px] sm:h-[524px] top-[18px] left-[50%] -translate-x-1/2 object-cover pointer-events-none z-20"
                alt="Y"
                src="/y-1.png"
                loading="lazy"
              />
            </div>
          </header>
          
          {/* Buy Tickets Card */}
          <section className="flex justify-center mt-2 sm:-mt-16">
            <Card 
              className="flex flex-col w-full max-w-[600px] mx-4 sm:mx-0 border-none shadow-none cursor-pointer transform transition-all duration-300 hover:scale-[1.02]"
              onClick={() => window.open('https://www.eventbrite.com/o/the-social-study-109108281831', '_blank')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  window.open('https://www.eventbrite.com/o/the-social-study-109108281831', '_blank');
                }
              }}
            >
              <CardContent className="p-0">
                <div className="relative w-full h-[120px] sm:h-[160px] border-[3px] border-solid border-black rounded-[26px] bg-[#e6b74b] pointer-events-none">
                  <img
                    className="absolute w-[100px] h-[100px] sm:w-[150px] sm:h-[150px] top-[5px] left-[10px] sm:left-[30px] object-cover"
                    alt="Tickets"
                    src="/tickets.png"
                    loading="lazy"
                  />
                  <div className="absolute w-[200px] sm:w-[400px] h-[100px] top-[35px] sm:top-[45px] left-[120px] sm:left-[180px] [font-family:'Baloo_2',Helvetica] font-extrabold text-[#592d10] text-3xl sm:text-6xl tracking-[0]">
                    BUY TICKETS
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Action Cards Section */}
          <section className="flex justify-center mt-6 sm:-mt-8">
            <div className="relative w-[832px] h-[562px] hidden sm:block">
              {/* Action Cards */}
              {actionCards.map((card, index) => (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (card.id === 1) {
                      setNewsletterOpen(true);
                    } else if (card.id === 2) {
                      setSpeakerOpen(true);
                    } else if (card.id === 3) {
                      setHostEventOpen(true);
                    } else {
                      setCityOpen(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (card.id === 1) {
                        setNewsletterOpen(true);
                      } else if (card.id === 2) {
                        setSpeakerOpen(true);
                      } else if (card.id === 3) {
                        setHostEventOpen(true);
                      } else {
                        setCityOpen(true);
                      }
                    }
                  }}
                  key={card.id}
                  className={`absolute w-[397px] ${card.cardHeight} cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    index === 0
                      ? "top-0 left-[-5px]"
                      : index === 1
                        ? "top-[26px] left-[433px]"
                        : index === 2
                          ? "top-[332px] left-[-5px]"
                          : "top-[341px] left-[433px]"
                  }`}
                >
                  <div
                    className={`absolute w-[397px] h-[212px] ${card.contentTop} left-0 ${card.bgColor} ${card.hoverBg} transition-colors duration-300 rounded-[26px] border-[3px] border-solid border-black`}
                  />

                  <img
                    className={`absolute ${card.imageWidth} ${card.imageHeight} ${card.imageTop} ${card.imageLeft} object-cover`}
                    alt={card.title}
                    src={card.imageSrc}
                    loading="lazy"
                    style={card.id === 4 ? { zIndex: 10 } : undefined}
                  />

                  <div className="absolute w-[391px] h-[66px] bottom-[3px] left-[3px] bg-[#f7f0d0] rounded-[0px_0px_23px_23px]" />

                  <div
                    className={`absolute ${card.titleLeft} bottom-0 w-full h-[66px] flex items-center justify-center text-center [font-family:'Baloo_2',Helvetica] font-extrabold text-black text-[42px] tracking-[0] whitespace-nowrap`}
                  >
                    {card.title}
                  </div>
                </div>
              ))}
            </div>
            <div className="w-full px-4 grid grid-cols-1 gap-6 sm:hidden">
              {actionCards.map((card, index) => (
                <div
                  key={card.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (card.id === 1) setNewsletterOpen(true);
                    else if (card.id === 2) setSpeakerOpen(true);
                    else if (card.id === 3) setHostEventOpen(true);
                    else setCityOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (card.id === 1) setNewsletterOpen(true);
                      else if (card.id === 2) setSpeakerOpen(true);
                      else if (card.id === 3) setHostEventOpen(true);
                      else setCityOpen(true);
                    }
                  }}
                  className="relative w-full h-[300px] cursor-pointer transition-all duration-300 transform hover:scale-105"
                >
                  <div className={`relative w-full h-full ${card.bgColor} ${card.hoverBg} rounded-[26px] border-[3px] border-solid border-black`}>
                    <img
                      className={`absolute left-1/2 -translate-x-1/2 object-contain ${card.mobileImageSize} ${card.mobileImageTop} ${card.id === 4 ? 'z-[11]' : ''}`}
                      alt={card.title}
                      src={card.imageSrc}
                      loading="lazy"
                    />
                    <div className="absolute w-[calc(100%)] h-[66px] bottom-0 left-0 bg-[#f7f0d0] rounded-[0px_0px_23px_23px] z-10" />
                    <div
                      className="absolute bottom-0 w-full h-[66px] flex items-center justify-center text-center [font-family:'Baloo_2',Helvetica] font-extrabold text-black text-[31px] tracking-[0] whitespace-nowrap z-20"
                    >
                      {card.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section className="flex flex-col items-center justify-center p-1.5 mt-13">
            <div className="flex justify-center mb-8">
              <img
                className="w-[150px] h-[150px] sm:w-[230px] sm:h-[230px] object-cover"
                alt="FAQ"
                src="/faq-1.png"
                loading="lazy"
              />
            </div>
            <Accordion type="single" collapsible className="w-full max-w-[800px] px-4 sm:px-0">
              {[
                {
                  q: "What is The Social Study?",
                  a: "Talks from professors, experts, and great storytellers—hosted in bars. No slides. No homework. Just interesting ideas in a casual setting."
                },
                {
                  q: "How do I buy tickets?",
                  a: "We send out a newsletter when tickets go on sale. To avoid missing out, sign up above. We also post on Instagram. Each event is intimate and space is limited."
                },
                {
                  q: "What happens at a Social Study event?",
                  a: "One speaker. A 60-minute talk, followed by 20 minutes of Q&A. A good crowd. A drink or two. Time to hang out."
                },
                {
                  q: "Where are the events?",
                  a: "Bars and breweries in various cities. We move around."
                },
                {
                  q: "What if I don't drink?",
                  a: "No pressure. Most places have non-alcoholic options."
                },
                {
                  q: "Can I speak at one?",
                  a: "Yes. If you've got something to share and you're a strong storyteller, fill out the form above."
                },
                {
                  q: "Do I need a ticket?",
                  a: "Yep. All events are ticketed and space is limited."
                },
                {
                  q: "What if it's sold out?",
                  a: "Each event has a waitlist. If you don't see it, that means it's full. If you missed out, join the email list to get first dibs on the next one."
                }
              ].map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border-[3px] border-black rounded-[26px] mb-4 overflow-hidden data-[state=open]:scale-[1.02] transition-transform"
                >
                  <AccordionTrigger className="px-6 text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#592d10] hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 text-lg [font-family:'Patrick_Hand',Helvetica]">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
        <footer className="flex justify-center items-center py-8 mt-8 text-[#592d10] [font-family:'Patrick_Hand',Helvetica] text-2xl">
          <a href="mailto:contact@thesocial.study" className="hover:underline transition-colors duration-300 hover:text-[#2a5d67] mr-2">contact@thesocial.study</a>
          <span>for all other inquiries</span>
        </footer>
      </div>
      <NewsletterDialog open={newsletterOpen} onOpenChange={setNewsletterOpen} />
      <SpeakerDialog open={speakerOpen} onOpenChange={setSpeakerOpen} />
      <HostEventDialog open={hostEventOpen} onOpenChange={setHostEventOpen} />
      <CityDialog open={cityOpen} onOpenChange={setCityOpen} />
    </main>
  );
};