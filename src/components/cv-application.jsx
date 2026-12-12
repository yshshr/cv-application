import { GeneralInformation } from "./general-information.jsx";
import {EducationalExperience} from './educational-experience.jsx'
import {PracticalExperience} from './practical-experience.jsx'

export function CvApplication(){
  return (
  <form>
    <h1>简历</h1>
    <GeneralInformation />
    <EducationalExperience />
    <PracticalExperience />
  </form>
  );
}