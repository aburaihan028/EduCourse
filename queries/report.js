import { replaceMongoIdInObject } from "@/lib/convertData";
import { Assessment } from "@/models/assessment.model";
import { Report } from "@/models/report.model";
import { dbConnect } from "@/service/mongo";

export const getReport = async (filter) => {
  try {
    await dbConnect();
    const report = await Report.findOne(filter)
      .populate({
        path: "quizAssessment",
        modle: Assessment,
      })
      .lean();

    return replaceMongoIdInObject(report);
  } catch (error) {
    console.error("report:", error);
    return [];
  }
};
