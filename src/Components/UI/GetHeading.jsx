import ScienceIcon from "@mui/icons-material/Science";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BarChartIcon from "@mui/icons-material/BarChart";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import AirIcon from "@mui/icons-material/Air";
import OpacityIcon from "@mui/icons-material/Opacity";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import GroupsIcon from "@mui/icons-material/Groups";
import Groups2Icon from "@mui/icons-material/Groups2";
import PieChartIcon from "@mui/icons-material/PieChart";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import StackedBarChartIcon from "@mui/icons-material/StackedBarChart";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
const headingIcons = {
    "clinical trial progress": ScienceIcon,
    "trial completion status": CheckCircleIcon,
    "trial progression": BarChartIcon,
    "vitals distribution": ShowChartIcon,
    "vital distribution": ShowChartIcon,
    "heart rate": MonitorHeartIcon,
    spo2: AirIcon,
    "respiratory rate": AirIcon,
    "blood pressure": OpacityIcon,
    temperature: ThermostatIcon,
    "trial cohort": GroupsIcon,
    "cohort size": Groups2Icon,
    "cohort age distribution": PieChartIcon,
    "vitals accuracy": GpsFixedIcon,
    "vitals accuracy & clinical trial progress": GpsFixedIcon,
    "medical regulatory standard": VerifiedUserIcon,
    "clinical trials accuracy": AssignmentTurnedInIcon,
    "bland-altman plot": ShowChartIcon,
    "box and whisker plot": Inventory2Icon,
    "error distribution": BarChartIcon,
    "error histogram": StackedBarChartIcon,
    "correlation plot": AccountTreeIcon,
};

export default function getHeadingIcon(text) {
    return headingIcons[String(text).trim().toLowerCase()];
}
