
package PlaceMateBackend.controller;

import PlaceMateBackend.model.Assessment;
import PlaceMateBackend.model.StudentSkill;
import PlaceMateBackend.repository.AssessmentRepository;
import PlaceMateBackend.repository.StudentSkillRepository;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/assessment")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://place-mate-ai-wine.vercel.app"
})
public class AssessmentController {

    private final AssessmentRepository assessmentRepository;
    private final StudentSkillRepository skillRepository;

    public AssessmentController(
            AssessmentRepository assessmentRepository,
            StudentSkillRepository skillRepository) {

        this.assessmentRepository = assessmentRepository;
        this.skillRepository = skillRepository;
    }

    @PostMapping
    public Map<String, Object> saveAssessment(
            @RequestBody Map<String, Object> request) {

        Map<String, Object> response = new HashMap<>();

        String email = (String) request.get("email");
        int score = ((Number) request.get("score")).intValue();

        Assessment existing =
                assessmentRepository.findByEmail(email).orElse(null);

        if (existing != null) {
            existing.setScore(score);
            assessmentRepository.save(existing);
        } else {
            Assessment assessment = new Assessment();
            assessment.setEmail(email);
            assessment.setScore(score);
            assessmentRepository.save(assessment);
        }

        Map<String, Object> skillScores =
                (Map<String, Object>) request.get("skillScores");

        if (skillScores != null) {

            StudentSkill studentSkill =
                    skillRepository.findByEmail(email).orElse(null);

            if (studentSkill == null) {
                studentSkill = new StudentSkill();
                studentSkill.setEmail(email);
            }

            if (skillScores.get("java") != null)
                studentSkill.setJava(
                    ((Number) skillScores.get("java")).intValue());

            if (skillScores.get("python") != null)
                studentSkill.setPython(
                    ((Number) skillScores.get("python")).intValue());

            if (skillScores.get("sqlSkill") != null)
                studentSkill.setSqlSkill(
                    ((Number) skillScores.get("sqlSkill")).intValue());

            if (skillScores.get("dsa") != null)
                studentSkill.setDsa(
                    ((Number) skillScores.get("dsa")).intValue());

            if (skillScores.get("htmlCss") != null)
                studentSkill.setHtmlCss(
                    ((Number) skillScores.get("htmlCss")).intValue());

            if (skillScores.get("react") != null)
                studentSkill.setReact(
                    ((Number) skillScores.get("react")).intValue());

            skillRepository.save(studentSkill);
        }

        response.put("status", "success");
        response.put("message", "Assessment and skill scores saved successfully.");
        response.put("score", score);

        return response;
    }

    @GetMapping("/{email}")
    public Map<String, Object> getAssessment(
            @PathVariable String email) {

        Map<String, Object> response = new HashMap<>();

        Assessment assessment =
                assessmentRepository.findByEmail(email).orElse(null);

        if (assessment == null) {
            response.put("status", "error");
            response.put("score", 0);
            response.put("message", "Assessment not found.");
            return response;
        }

        response.put("status", "success");
        response.put("score", assessment.getScore());

        return response;
    }
}
