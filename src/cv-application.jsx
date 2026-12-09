import { GeneralInformation } from "./general-information.jsx";
import {EducationalExperience} from './educational-experience.jsx'

export function CvApplication(){
  return (
  <form>
    <GeneralInformation />
    <EducationalExperience />
  </form>
  );
}