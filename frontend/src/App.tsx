import axios from "axios";
import { useState, useRef } from "react"
import Container from '@mui/material/Container';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

function App() {
  const [emailContent, setEmailContent] = useState('')
  const [tone, setTone] = useState('')
  const [generatedReply, setGeneratedReply] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const passref = useRef<HTMLTextAreaElement>(null);

  // generate reply function API call handled here
  const handleGenerateReply = async () => {
    alert("Generating reply...")
    setLoading(true)
    setError('')

    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/email/generate`, {
        emailContent,
        tone
      })
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data))
    } catch (error) {
      setError("Failed to generate reply. Please try again later.")
      console.error("Error generating reply:", error)
    } finally {
      setLoading(false)
    }

  }

  // copy reply function
  const handleCopyReply = () => {
    navigator.clipboard.writeText(generatedReply)
    passref.current?.select();
   
  }



  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        QuickReply
      </Typography>


      <Box sx={{ mx: 4 }}>
        <TextField
          label="Email Content"
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          value={emailContent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />



        <FormControl fullWidth sx={{ mb: 2 }}>

          <InputLabel>Tone (Optional)</InputLabel>
          <Select
            label={"Tone (Optional)"}
            value={tone || ''}
            onChange={(e) => setTone(e.target.value)}>
            <MenuItem value="">None</MenuItem>
            <MenuItem value="formal">Formal</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" disabled={!emailContent || loading} onClick={handleGenerateReply}>
          {loading ? <CircularProgress size={20} /> : "Generate Reply"}
        </Button>

      </Box>

      {/* Error */}
      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {/* Generated Reply */}
      {generatedReply && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Generated Reply
          </Typography>


          <TextField
           inputRef={passref} 
            label="Generated Reply"
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            value={generatedReply || ''}
            InputProps={{ readOnly: true }}
            sx={{ mb: 2 }}
          />
          <Button variant="contained" sx={{ mt: 2 }} disabled={!generatedReply || loading} onClick={handleCopyReply}>
            Copy Reply
          </Button>
        </Box>
      )}
    </Container>

  )
}

export default App
