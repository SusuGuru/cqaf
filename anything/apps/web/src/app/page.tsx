'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';

import {
  Brain,
  Settings2,
  ArrowRight,
  Shuffle,
} from 'lucide-react';


const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';


interface SessionResponse {
  id: string | number;
  mode: string;
  created_at?: string;
}


export default function HomePage() {

  const router = useRouter();

  const [assignedMode, setAssignedMode] =
    useState<string | null>(null);



  const startSessionMutation = useMutation({

    mutationFn: async (): Promise<SessionResponse> => {

      const response = await fetch(
        `${API_URL}/sessions/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );


      if (!response.ok) {

        const error =
          await response.text();

        throw new Error(
          error || 'Failed to create session'
        );
      }


      return response.json();
    },


    onSuccess: (session) => {

      console.log(
        'CQAF Session Created:',
        session
      );


      localStorage.setItem(
        'cqaf_session',
        JSON.stringify(session)
      );


      setAssignedMode(session.mode);


      setTimeout(() => {

        router.push(
          `/experiment?session=${session.id}`
        );

      }, 1500);

    },

  });



  return (

    <main className="
      min-h-screen
      bg-[#F9FAFB]
      flex
      items-center
      justify-center
      p-6
    ">


      <div className="
        max-w-3xl
        w-full
        space-y-8
      ">


        {/* Header */}

        <section className="
          text-center
          space-y-3
        ">

          <div className="
            inline-flex
            items-center
            gap-2
            px-3
            py-1.5
            rounded-full
            bg-blue-50
            text-blue-600
            text-sm
            font-medium
          ">

            <Brain className="w-4 h-4"/>

            Experimental Protocol v1.0

          </div>


          <h1 className="
            text-4xl
            font-semibold
            text-gray-900
          ">

            CQAF Experiment

          </h1>


          <p className="
            text-gray-500
            text-lg
          ">

            Randomised controlled study measuring
            Cognitive Quality Assurance Framework effects.

          </p>


        </section>



        {/* Conditions */}


        <div className="
          grid
          md:grid-cols-2
          gap-5
        ">


          <Card>

            <CardHeader>


              <div className="
                p-2
                w-fit
                rounded-lg
                bg-gray-100
              ">

                <Settings2
                  className="
                    w-5
                    h-5
                    text-gray-600
                  "
                />

              </div>


              <CardTitle>

                Control Condition

              </CardTitle>


              <p className="
                text-sm
                text-gray-500
              ">

                Standard learning progression.

              </p>


            </CardHeader>


            <CardContent>


              <ul className="space-y-2">


                <li>
                  • Standard progression
                </li>

                <li>
                  • No interventions
                </li>

                <li>
                  • Baseline metrics
                </li>


              </ul>


            </CardContent>


          </Card>




          <Card>


            <CardHeader>


              <div className="
                p-2
                w-fit
                rounded-lg
                bg-blue-50
              ">


                <Brain
                  className="
                    w-5
                    h-5
                    text-blue-600
                  "
                />


              </div>



              <CardTitle>

                CQAF Condition

              </CardTitle>



              <p className="
                text-sm
                text-gray-500
              ">

                Attention monitoring with interventions.

              </p>


            </CardHeader>



            <CardContent>


              <ul className="space-y-2">


                <li>
                  • Attention monitoring
                </li>


                <li>
                  • Cognitive interventions
                </li>


                <li>
                  • Retention tracking
                </li>


              </ul>


            </CardContent>


          </Card>


        </div>




        {/* Start Button */}


        <div className="
          flex
          flex-col
          items-center
          gap-4
        ">


          {
            assignedMode ? (


              <div className="
                p-5
                rounded-xl
                bg-blue-50
                border
                border-blue-200
                text-center
                w-full
                max-w-sm
              ">


                <p className="
                  text-sm
                  text-gray-500
                ">

                  Assigned Group

                </p>


                <p className="
                  text-2xl
                  font-bold
                  text-blue-700
                ">

                  {assignedMode.toUpperCase()}

                </p>



              </div>



            ) : (



              <Button

                onClick={() =>
                  startSessionMutation.mutate()
                }


                disabled={
                  startSessionMutation.isPending
                }


                className="
                  rounded-full
                  px-10
                  py-6
                  text-lg
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                "

              >


                {
                  startSessionMutation.isPending
                  ?

                  'Assigning group...'

                  :

                  <>

                    <Shuffle
                      className="
                        w-5
                        h-5
                        mr-2
                      "
                    />

                    Enter Experiment

                  </>

                }


              </Button>



            )

          }




          {
            startSessionMutation.isError &&

            <p className="
              text-red-500
              text-sm
            ">

              Unable to start experiment.

            </p>

          }


        </div>





        {/* Dashboard Button */}


        <div className="
          flex
          justify-center
        ">


          <Button

            variant="ghost"

            onClick={() =>
              router.push('/analytics')
            }


            className="
              text-gray-500
            "

          >

            View Statistical Dashboard


            <ArrowRight
              className="
                w-4
                h-4
                ml-2
              "
            />


          </Button>



        </div>



      </div>


    </main>

  );

}